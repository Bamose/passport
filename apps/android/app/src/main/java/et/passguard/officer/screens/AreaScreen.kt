package et.passguard.officer.screens

import android.Manifest
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import et.passguard.officer.OfficerModel
import et.passguard.officer.R
import et.passguard.officer.Screen
import et.passguard.officer.data.Language
import et.passguard.officer.kiosk.AreaState
import et.passguard.officer.kiosk.AreaStatus
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Notice
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.t
import java.util.Locale

private val PERMISSIONS =
    arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION)

@Composable
fun AreaScreen(model: OfficerModel, state: AreaState) {
    val guard = model.app.areaGuard
    val settings by model.app.settings.current.collectAsState()
    val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { guard.recheck() }
    val english = settings.language == Language.EN
    Shell(
        title = t("Checks are locked", "ምርመራ ተቆልፏል"),
        subtitle = t(
            "This phone works only in the area your admin chose.",
            "ይህ ስልክ የሚሠራው አስተዳዳሪዎ በመረጡት አካባቢ ብቻ ነው።",
        ),
        footer = {
            if (state.status == AreaStatus.DENIED) {
                ActionButton(t("Allow location", "አካባቢን ፍቀድ")) { ask.launch(PERMISSIONS) }
            } else {
                ActionButton(t("Try again", "እንደገና ሞክር"), onClick = guard::recheck)
            }
            ActionButton(t("History", "ታሪክ"), ButtonKind.OUTLINE) { model.go(Screen.HISTORY) }
            ActionButton(t("Admin settings, needs PIN", "የአስተዳዳሪ ቅንብሮች፣ ፒን ያስፈልጋል"), ButtonKind.OUTLINE) {
                model.go(Screen.PIN)
            }
            ActionButton(if (english) "አማርኛ" else "English", ButtonKind.GHOST) {
                model.app.settings.setLanguage(if (english) Language.AM else Language.EN)
            }
        },
    ) {
        Notice(
            title = title(state.status),
            body = body(state),
            icon = R.drawable.ic_alert,
            color = if (state.status == AreaStatus.SEARCHING) palette.warning else palette.danger,
        )
    }
}

@Composable
private fun title(status: AreaStatus) = when (status) {
    AreaStatus.OUTSIDE -> t("Outside the allowed area", "ከተፈቀደው አካባቢ ውጭ")
    AreaStatus.DENIED -> t("Location is not allowed", "አካባቢን ማየት አልተፈቀደም")
    AreaStatus.DISABLED -> t("Location is off", "የስልኩ አካባቢ ጠፍቷል")
    AreaStatus.FAKE -> t("Fake location found", "ሐሰተኛ አካባቢ ተገኝቷል")
    else -> t("Finding this phone", "ስልኩ ያለበትን በመፈለግ ላይ")
}

@Composable
private fun body(state: AreaState) = when (state.status) {
    AreaStatus.OUTSIDE -> {
        val away = distance(state.distanceM ?: 0)
        t("$away from the allowed place. Take the phone back to continue.", "ከተፈቀደው ቦታ $away ርቀት። ለመቀጠል ስልኩን ይመልሱ።")
    }
    AreaStatus.DENIED -> t(
        "Allow exact location. If nothing opens, an admin can allow it in the phone settings.",
        "ትክክለኛ አካባቢን ይፍቀዱ። ምንም ካልተከፈተ አስተዳዳሪ በስልኩ ቅንብሮች ውስጥ ሊፈቅድ ይችላል።",
    )
    AreaStatus.DISABLED -> t("An admin must turn it on in the phone settings.", "አስተዳዳሪ በስልኩ ቅንብሮች ውስጥ ማብራት አለበት።")
    AreaStatus.FAKE -> t("Another app is changing the location. Tell your admin.", "ሌላ መተግበሪያ አካባቢውን እየቀየረ ነው። ለአስተዳዳሪዎ ያሳውቁ።")
    else -> t("This can take a minute. Go near a window if it takes longer.", "ይህ አንድ ደቂቃ ሊወስድ ይችላል። ከዘገየ ወደ መስኮት ይጠጉ።")
}

private fun distance(meters: Int) =
    if (meters < 1000) "$meters m" else String.format(Locale.ROOT, "%.1f km", meters / 1000.0)
