package et.passguard.officer.screens

import android.Manifest
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.unit.dp
import et.passguard.officer.MainActivity
import et.passguard.officer.OfficerModel
import et.passguard.officer.Screen
import et.passguard.officer.data.Language
import et.passguard.officer.kiosk.PIN_LENGTH
import et.passguard.officer.kiosk.pinProblem
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.Body
import et.passguard.officer.ui.Choice
import et.passguard.officer.ui.PinPad
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.t
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.util.Locale

@Composable
fun SetupScreen(model: OfficerModel, activity: MainActivity) {
    var choosing by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    val camera = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { choosing = true }
    if (choosing) {
        NewPin(onBack = { choosing = false }) { pin ->
            scope.launch {
                model.setPin(pin)
                activity.lock()
            }
        }
        return
    }
    val settings = model.app.settings
    val current by settings.current.collectAsState()
    Shell(
        title = t("Set up this phone", "ይህን ስልክ ያዘጋጁ"),
        subtitle = t(
            "An admin does this once. Next you choose the PIN that unlocks the phone.",
            "ይህን አስተዳዳሪ አንድ ጊዜ ያደርጋል። ቀጥሎ ስልኩን የሚከፍተውን ፒን ይመርጣሉ።",
        ),
        footer = {
            ActionButton(t("Continue", "ቀጥል")) { camera.launch(Manifest.permission.CAMERA) }
        },
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Choice("English", selected = current.language == Language.EN) { settings.setLanguage(Language.EN) }
            Choice("አማርኛ", selected = current.language == Language.AM) { settings.setLanguage(Language.AM) }
        }
    }
}

@Composable
fun NewPin(onBack: () -> Unit, onChosen: (String) -> Unit) {
    var first by remember { mutableStateOf<String?>(null) }
    var problem by remember { mutableStateOf<Pair<String, String>?>(null) }
    var saving by remember { mutableStateOf(false) }
    Shell(
        title = if (first == null) t("Choose an admin PIN", "የአስተዳዳሪ ፒን ይምረጡ") else t("Enter the PIN again", "ፒኑን እንደገና ያስገቡ"),
        subtitle = t(
            "$PIN_LENGTH digits. Keep it safe: it cannot be recovered.",
            "$PIN_LENGTH አሃዞች። በጥንቃቄ ይያዙት፤ ከጠፋ መልሶ ማግኘት አይቻልም።",
        ),
        onBack = onBack,
    ) {
        problem?.let { Body(t(it.first, it.second), palette.danger) }
        PinPad(enabled = !saving) { pin ->
            val expected = first
            when {
                expected == null && pinProblem(pin) != null ->
                    problem = "Too easy to guess. Choose another PIN." to "በቀላሉ ይገመታል። ሌላ ፒን ይምረጡ።"
                expected == null -> {
                    problem = null
                    first = pin
                }
                expected == pin -> {
                    saving = true
                    onChosen(pin)
                }
                else -> {
                    first = null
                    problem = "The PINs were different. Start again." to "ፒኖቹ አይመሳሰሉም። እንደገና ይጀምሩ።"
                }
            }
        }
    }
}

@Composable
fun UnlockScreen(model: OfficerModel) {
    val scope = rememberCoroutineScope()
    var remaining by remember { mutableLongStateOf(model.app.pin.remainingMs()) }
    var wrong by remember { mutableStateOf(false) }
    var checking by remember { mutableStateOf(false) }
    LaunchedEffect(remaining > 0) {
        while (remaining > 0) {
            delay(COUNTDOWN_MS)
            remaining = model.app.pin.remainingMs()
        }
    }
    Shell(
        title = t("Admin PIN", "የአስተዳዳሪ ፒን"),
        subtitle = t("Needed to open settings or unlock the phone.", "ቅንብሮችን ለመክፈት ወይም ስልኩን ለማስከፈት ያስፈልጋል።"),
        onBack = { model.go(Screen.HOME) },
    ) {
        when {
            remaining > 0 -> Body(waitText(remaining), palette.danger)
            wrong -> Body(t("Wrong PIN", "የተሳሳተ ፒን"), palette.danger)
            checking -> CircularProgressIndicator(color = palette.accent)
        }
        PinPad(enabled = remaining == 0L && !checking) { pin ->
            checking = true
            wrong = false
            scope.launch {
                wrong = !model.unlock(pin)
                remaining = model.app.pin.remainingMs()
                checking = false
            }
        }
    }
}

@Composable
private fun waitText(remainingMs: Long): String {
    val seconds = (remainingMs + 999) / 1000
    val clock = String.format(Locale.ROOT, "%d:%02d", seconds / 60, seconds % 60)
    return t("Too many wrong tries. Wait $clock.", "ብዙ የተሳሳቱ ሙከራዎች። $clock ይጠብቁ።")
}

private const val COUNTDOWN_MS = 500L
