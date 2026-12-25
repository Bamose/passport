package et.passguard.officer.screens

import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import et.passguard.officer.BuildConfig
import et.passguard.officer.MainActivity
import et.passguard.officer.OfficerModel
import et.passguard.officer.R
import et.passguard.officer.Screen
import et.passguard.officer.check.MorphMode
import et.passguard.officer.data.Appearance
import et.passguard.officer.kiosk.KioskState
import et.passguard.officer.kiosk.LockMode
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Caption
import et.passguard.officer.ui.Card
import et.passguard.officer.ui.Choice
import et.passguard.officer.ui.Heading
import et.passguard.officer.ui.InfoRow
import et.passguard.officer.ui.Notice
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.t
import kotlinx.coroutines.launch

@Composable
fun AdminScreen(model: OfficerModel, activity: MainActivity) {
    val lock by activity.kiosk.current.collectAsState()
    val settings by model.app.settings.current.collectAsState()
    val scope = rememberCoroutineScope()
    var changingPin by remember { mutableStateOf(false) }
    if (changingPin) {
        NewPin(onBack = { changingPin = false }) { pin ->
            scope.launch {
                model.setPin(pin)
                changingPin = false
            }
        }
        return
    }
    Shell(
        title = t("Admin settings", "የአስተዳዳሪ ቅንብሮች"),
        onBack = { model.go(Screen.HOME) },
        footer = {
            ActionButton(t("Done, lock the phone", "ጨርሻለሁ፣ ስልኩን ቆልፍ")) {
                model.go(Screen.HOME)
                activity.kiosk.relock()
            }
        },
    ) {
        LockCard(lock, activity)
        Card {
            Heading(t("PIN", "ፒን"))
            ActionButton(t("Change admin PIN", "የአስተዳዳሪ ፒን ቀይር"), ButtonKind.OUTLINE) { changingPin = true }
        }
        ServerCard(model)
        Card {
            Heading(t("Morph check", "የተቀላቀለ ፎቶ ምርመራ"))
            Caption(
                t(
                    "No morph detector is installed. Every check says it was not checked, in every mode.",
                    "የተቀላቀለ ፎቶ መለያ አልተጫነም። በሁሉም ሁኔታ እያንዳንዱ ምርመራ አልተመረመረም ይላል።",
                ),
            )
            val set = model.app.settings::setMorphMode
            Choice(t("Off", "ጠፍቷል"), selected = settings.morphMode == MorphMode.OFF) { set(MorphMode.OFF) }
            Choice(t("Silent", "በዝምታ"), selected = settings.morphMode == MorphMode.SILENT) { set(MorphMode.SILENT) }
            Choice(t("Advisory", "ምክር"), selected = settings.morphMode == MorphMode.ADVISORY) { set(MorphMode.ADVISORY) }
        }
        Card {
            Heading(t("Appearance", "ገጽታ"))
            val set = model.app.settings::setAppearance
            Choice(t("Same as the phone", "እንደ ስልኩ"), selected = settings.appearance == Appearance.SYSTEM) { set(Appearance.SYSTEM) }
            Choice(t("Light", "ብሩህ"), selected = settings.appearance == Appearance.LIGHT) { set(Appearance.LIGHT) }
            Choice(t("Dark", "ጨለማ"), selected = settings.appearance == Appearance.DARK) { set(Appearance.DARK) }
        }
        Card {
            Heading(t("About this phone", "ስለዚህ ስልክ"))
            InfoRow(t("App version", "የመተግበሪያ ስሪት"), BuildConfig.VERSION_NAME)
            InfoRow(t("Device ID", "የመሣሪያ መለያ"), settings.deviceId)
            InfoRow(t("Country certificates", "የአገር ሰርተፍኬቶች"), model.app.anchors.size.toString())
            Caption(t("Amharic text is a draft and needs review.", "የአማርኛ ጽሑፉ ረቂቅ ነው፤ ግምገማ ያስፈልገዋል።"))
        }
    }
}

@Composable
private fun LockCard(lock: KioskState, activity: MainActivity) {
    var removing by remember { mutableStateOf(false) }
    Card {
        Heading(t("Kiosk lock", "የኪዮስክ መቆለፊያ"))
        Caption(
            when (lock.mode) {
                LockMode.LOCKED -> t(
                    "Full lock. Only this PIN lets anyone leave the app.",
                    "ሙሉ መቆለፊያ። ከመተግበሪያው የሚያስወጣው ይህ ፒን ብቻ ነው።",
                )
                LockMode.PINNED -> t(
                    "Basic lock only. Holding Back and Overview, or swiping up and holding, still leaves the app. Set this phone up as device owner for a full lock.",
                    "መሠረታዊ መቆለፊያ ብቻ። የተመለስ እና የእይታ ቁልፎችን በመያዝ ወይም ወደ ላይ ጠርጎ በመያዝ አሁንም መውጣት ይቻላል። ለሙሉ መቆለፊያ ስልኩን የመሣሪያ ባለቤት አድርገው ያዘጋጁ።",
                )
                LockMode.OFF -> t("Not locked right now.", "አሁን አልተቆለፈም።")
            },
        )
        if (lock.escapes > 0) {
            Notice(
                t("Left without the PIN ${lock.escapes} times", "ያለ ፒን ${lock.escapes} ጊዜ ተወጥቷል"),
                icon = R.drawable.ic_alert,
            )
            ActionButton(t("Clear this count", "ቆጠራውን አጥፋ"), ButtonKind.GHOST) { activity.kiosk.clearEscapes() }
        }
        ActionButton(t("Unlock and leave the app", "ክፈት እና ከመተግበሪያው ውጣ"), ButtonKind.OUTLINE) { activity.leave() }
        ActionButton(t("Unlock and open phone settings", "ክፈት እና የስልክ ቅንብሮችን ክፈት"), ButtonKind.OUTLINE) { activity.openPhoneSettings() }
        if (lock.deviceOwner) {
            ActionButton(t("Remove device owner", "የመሣሪያ ባለቤትነትን አስወግድ"), ButtonKind.DANGER) { removing = true }
        }
    }
    if (removing) {
        AlertDialog(
            onDismissRequest = { removing = false },
            title = { Text(t("Remove device owner?", "የመሣሪያ ባለቤትነትን ያስወግዱ?")) },
            text = {
                Text(
                    t(
                        "The full lock stops working. Setting it up again needs a computer.",
                        "ሙሉ መቆለፊያው መሥራት ያቆማል። እንደገና ለማዘጋጀት ኮምፒውተር ያስፈልጋል።",
                    ),
                )
            },
            confirmButton = {
                ActionButton(t("Remove", "አስወግድ"), ButtonKind.DANGER) {
                    removing = false
                    activity.kiosk.removeDeviceOwner()
                }
            },
            dismissButton = { ActionButton(t("Keep", "አቆይ"), ButtonKind.GHOST) { removing = false } },
        )
    }
}
