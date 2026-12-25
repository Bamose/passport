package et.passguard.officer.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import et.passguard.officer.MainActivity
import et.passguard.officer.OfficerModel
import et.passguard.officer.R
import et.passguard.officer.Screen
import et.passguard.officer.check.Decision
import et.passguard.officer.data.Language
import et.passguard.officer.kiosk.LockMode
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Card
import et.passguard.officer.ui.Heading
import et.passguard.officer.ui.IconAction
import et.passguard.officer.ui.InfoRow
import et.passguard.officer.ui.Notice
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.t
import java.time.ZoneId
import java.time.format.DateTimeFormatter

private val TIME: DateTimeFormatter = DateTimeFormatter.ofPattern("d/M HH:mm")

fun java.time.Instant.shown(): String = TIME.format(atZone(ZoneId.systemDefault()))

@Composable
fun HomeScreen(model: OfficerModel, activity: MainActivity) {
    val entries by model.app.log.entries.collectAsState()
    val settings by model.app.settings.current.collectAsState()
    val lock by activity.kiosk.current.collectAsState()
    val lockEnabled by model.app.kioskLink.lockEnabled.collectAsState()
    val pending = entries.count { !it.synced }
    val last = entries.lastOrNull()
    Shell(
        title = t("Photo check", "የፎቶ ምርመራ"),
        subtitle = t(
            "Scan the passport, read the chip, check the face.",
            "ፓስፖርቱን ስካን ያድርጉ፣ ቺፑን ያንብቡ፣ ፊቱን ይመርምሩ።",
        ),
        footer = {
            ActionButton(t("Start check", "ምርመራ ጀምር"), onClick = model::startCheck)
            ActionButton(t("History", "ታሪክ"), ButtonKind.OUTLINE) { model.go(Screen.HISTORY) }
        },
    ) {
        model.lastDecision?.let { decision ->
            Notice(
                title = decisionText(decision),
                body = t("Recorded on this phone. It syncs by itself.", "በዚህ ስልክ ተመዝግቧል። በራሱ ይመሳሰላል።"),
                icon = R.drawable.ic_check,
                color = palette.accent,
            )
        }
        if (!lockEnabled) {
            Notice(
                title = t("The console turned the lock off", "ኮንሶሉ መቆለፊያውን አጥፍቷል"),
                body = t("An admin can turn it on again in the console, under Kiosks.", "አስተዳዳሪ በኮንሶሉ ውስጥ በኪዮስኮች ስር እንደገና ማብራት ይችላል።"),
                icon = R.drawable.ic_alert,
            )
        } else if (lock.mode == LockMode.OFF) {
            Notice(
                title = t("This phone is not locked", "ይህ ስልክ አልተቆለፈም"),
                body = t("Lock it again before giving it to an officer.", "ለባለሥልጣን ከመስጠትዎ በፊት እንደገና ይቆልፉት።"),
                icon = R.drawable.ic_alert,
            )
            ActionButton(t("Lock now", "አሁን ቆልፍ"), ButtonKind.OUTLINE) { activity.kiosk.relock() }
        }
        Card {
            Heading(t("Status", "ሁኔታ"))
            InfoRow(
                t("Sync", "ማመሳሰል"),
                if (pending > 0) t("$pending waiting", "$pending በመጠባበቅ ላይ") else t("Up to date", "ተመሳስሏል"),
            )
            InfoRow(
                t("Last check", "የመጨረሻ ምርመራ"),
                last?.let { "${decisionText(it.decision)}, ${it.at.shown()}" } ?: t("None yet", "እስካሁን የለም"),
            )
        }
        Row(
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.fillMaxWidth(),
        ) {
            val english = settings.language == Language.EN
            IconAction(R.drawable.ic_language, if (english) "አማርኛ" else "English") {
                model.app.settings.setLanguage(if (english) Language.AM else Language.EN)
            }
            IconAction(R.drawable.ic_settings, t("Admin settings, needs PIN", "የአስተዳዳሪ ቅንብሮች፣ ፒን ያስፈልጋል")) {
                model.go(Screen.PIN)
            }
        }
    }
}

@Composable
fun decisionText(decision: Decision) = when (decision) {
    Decision.ADMIT -> t("Admitted", "ተፈቅዷል")
    Decision.REFER -> t("Referred to secondary", "ወደ ሁለተኛ ምርመራ ተላልፏል")
}
