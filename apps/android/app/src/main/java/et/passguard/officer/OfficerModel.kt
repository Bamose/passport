package et.passguard.officer

import android.app.Application
import android.graphics.Bitmap
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import et.passguard.officer.camera.LiveCapture
import et.passguard.officer.check.CheckResult
import et.passguard.officer.check.CheckSession
import et.passguard.officer.check.Decision
import et.passguard.officer.check.OverrideReason
import et.passguard.officer.check.checkRecord
import et.passguard.officer.check.evaluateCheck
import et.passguard.officer.chip.ChipRead
import et.passguard.officer.face.decodePortrait
import et.passguard.officer.face.faceScores
import et.passguard.officer.mrz.MrzKey
import et.passguard.officer.mrz.ParsedMrz
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

enum class Screen { HOME, SCAN, MANUAL, CHIP, LIVE, RESULT, HISTORY, PIN, ADMIN }

val CHECK_SCREENS = setOf(Screen.SCAN, Screen.MANUAL, Screen.CHIP, Screen.LIVE, Screen.RESULT)

sealed interface Comparison {
    data object Running : Comparison
    data object Failed : Comparison
    data class Ready(val result: CheckResult) : Comparison
}

class OfficerModel(application: Application) : AndroidViewModel(application) {
    val app = application as OfficerApp
    var screen by mutableStateOf(Screen.HOME)
        private set
    var session by mutableStateOf(CheckSession())
        private set
    var comparison by mutableStateOf<Comparison>(Comparison.Running)
        private set
    var pinSet by mutableStateOf(!app.storageBroken.value && app.pin.isSet)
        private set
    var lastDecision by mutableStateOf<Decision?>(null)
        private set
    var saving by mutableStateOf(false)
        private set
    var saveFailed by mutableStateOf(false)
        private set
    private var comparing: Job? = null
    private var adminTimeout: Job? = null

    init {
        viewModelScope.launch(Dispatchers.Default) { runCatching { app.faces.warm() } }
    }

    fun go(target: Screen) {
        if (target == Screen.ADMIN) {
            return
        }
        lastDecision = null
        screen = target
        if (target == Screen.PIN) {
            app.sync.request()
        }
    }

    fun startCheck() {
        session = CheckSession(startedAt = System.currentTimeMillis())
        go(Screen.SCAN)
    }

    fun endCheck() {
        comparing?.cancel()
        session = CheckSession()
        comparison = Comparison.Running
        saveFailed = false
        go(Screen.HOME)
    }

    fun leftArea() {
        if (screen in CHECK_SCREENS) {
            endCheck()
        }
    }

    fun scanned(page: Bitmap?, mrz: ParsedMrz?) {
        session = session.copy(page = page, key = mrz?.key, chip = null, chipPhoto = null, live = null)
        go(if (mrz?.valid == true) Screen.CHIP else Screen.MANUAL)
    }

    fun typed(key: MrzKey) {
        session = session.copy(key = key, chip = null, chipPhoto = null)
        go(Screen.CHIP)
    }

    suspend fun chipRead(chip: ChipRead) {
        val photo = chip.portrait?.let { decodePortrait(app, it) }
        session = session.copy(chip = chip, chipPhoto = photo)
    }

    fun liveDone(live: LiveCapture?) {
        session = session.copy(live = live)
        go(Screen.RESULT)
        compare()
    }

    fun compare() {
        comparing?.cancel()
        comparison = Comparison.Running
        val current = session
        val morphMode = app.settings.current.value.morphMode
        comparing = viewModelScope.launch {
            comparison = try {
                val scores = withContext(Dispatchers.Default) {
                    faceScores(
                        page = current.page?.let { app.faces.analyse(it, withLiveness = false) },
                        chip = current.chipPhoto?.let { app.faces.analyse(it, withLiveness = false) },
                        live = current.live?.analysis,
                    )
                }
                val evaluation = evaluateCheck(current.signature, current.clone, scores, morphMode)
                val took = (System.currentTimeMillis() - current.startedAt).coerceAtLeast(0)
                Comparison.Ready(CheckResult(scores, evaluation, morphMode, took))
            } catch (error: CancellationException) {
                throw error
            } catch (_: Exception) {
                Comparison.Failed
            }
        }
    }

    fun decide(decision: Decision, override: OverrideReason?) {
        val result = (comparison as? Comparison.Ready)?.result ?: return
        if (saving) {
            return
        }
        saving = true
        saveFailed = false
        viewModelScope.launch {
            try {
                app.log.append(checkRecord(session, result, app.settings.current.value.deviceId, decision, override))
                endCheck()
                lastDecision = decision
                app.sync.request()
            } catch (error: CancellationException) {
                throw error
            } catch (_: Exception) {
                saveFailed = true
            } finally {
                saving = false
            }
        }
    }

    suspend fun setPin(pin: String) {
        app.pin.set(pin)
        pinSet = true
        app.sync.request()
    }

    suspend fun unlock(pin: String): Boolean {
        val right = app.pin.check(pin)
        if (right) {
            screen = Screen.ADMIN
            touched()
        }
        return right
    }

    fun touched() {
        adminTimeout?.cancel()
        if (screen != Screen.ADMIN) {
            return
        }
        adminTimeout = viewModelScope.launch {
            delay(ADMIN_IDLE_MS)
            closeAdmin()
        }
    }

    fun closeAdmin() {
        if (screen == Screen.ADMIN || screen == Screen.PIN) {
            screen = Screen.HOME
        }
    }

    companion object {
        private const val ADMIN_IDLE_MS = 120_000L
    }
}
