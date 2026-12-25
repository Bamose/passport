package et.passguard.officer

import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import et.passguard.officer.kiosk.AreaStatus
import et.passguard.officer.kiosk.Kiosk
import et.passguard.officer.screens.App
import kotlinx.coroutines.Job
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {
    private val model: OfficerModel by viewModels()
    val kiosk by lazy { Kiosk(this, model.app.store) { model.pinSet && model.app.kioskLink.lockEnabled.value } }

    private var settling: Job? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (!BuildConfig.DEBUG) {
            window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
        }
        if (!model.app.storageBroken.value) {
            followConsole()
        }
        setContent {
            BackHandler {}
            App(model, this)
        }
    }

    private fun followConsole() {
        val link = model.app.kioskLink
        lifecycleScope.launch {
            repeatOnLifecycle(Lifecycle.State.STARTED) {
                launch {
                    kiosk.current.collect { if (link.seen(it)) model.app.sync.request() }
                }
                launch { followArea() }
                var before = link.lockEnabled.value
                link.lockEnabled.collect { enabled ->
                    if (!enabled) {
                        kiosk.release()
                    } else if (!before) {
                        kiosk.relock()
                        lock()
                    }
                    before = enabled
                }
            }
        }
    }

    private suspend fun followArea(): Nothing = coroutineScope {
        val app = model.app
        launch {
            app.kioskLink.area.collect { area ->
                if (area != null) {
                    kiosk.allowLocation()
                    app.areaGuard.recheck()
                }
            }
        }
        launch { app.areaGuard.watch() }
        app.areaGuard.current.collect { state ->
            if (app.kioskLink.located(state)) app.sync.request()
            if (state.status == AreaStatus.OUTSIDE) model.leftArea()
        }
    }

    override fun onStart() {
        super.onStart()
        if (!model.app.storageBroken.value) {
            kiosk.onStart()
            model.app.sync.request()
        }
    }

    override fun onResume() {
        super.onResume()
        lock()
    }

    override fun onStop() {
        super.onStop()
        model.closeAdmin()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) {
            WindowCompat.getInsetsController(window, window.decorView).run {
                systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                hide(WindowInsetsCompat.Type.systemBars())
            }
            lock()
        }
    }

    override fun onUserInteraction() {
        super.onUserInteraction()
        model.touched()
        lock()
    }

    fun lock() {
        if (model.app.storageBroken.value) {
            return
        }
        kiosk.enforce()
        if (kiosk.waiting && settling?.isActive != true) {
            settling = lifecycleScope.launch {
                repeat(SETTLE_CHECKS) {
                    delay(SETTLE_MS)
                    kiosk.enforce()
                    if (!kiosk.waiting) return@launch
                }
            }
        }
    }

    fun leave() = leaveTo(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME))

    fun openPhoneSettings() = leaveTo(Intent(Settings.ACTION_SETTINGS))

    private fun leaveTo(intent: Intent) {
        kiosk.release()
        model.closeAdmin()
        startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }

    companion object {
        private const val SETTLE_MS = 500L
        private const val SETTLE_CHECKS = 60
    }
}
