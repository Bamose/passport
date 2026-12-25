package et.passguard.officer.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import et.passguard.officer.OfficerModel
import et.passguard.officer.R
import et.passguard.officer.Screen
import et.passguard.officer.check.Verdict
import et.passguard.officer.data.AuditEntry
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.Caption
import et.passguard.officer.ui.Card
import et.passguard.officer.ui.Heading
import et.passguard.officer.ui.Notice
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.t

@Composable
fun HistoryScreen(model: OfficerModel) {
    val entries by model.app.log.entries.collectAsState()
    val sync by model.app.sync.current.collectAsState()
    var broken by remember { mutableStateOf<Int?>(null) }
    LaunchedEffect(entries) { broken = model.app.log.brokenRecord() }
    val pending = entries.count { !it.synced }
    val rejected = entries.count { it.rejected }
    Shell(
        title = t("History", "ታሪክ"),
        subtitle = t(
            "Checks on this phone: ${entries.size}. Waiting to sync: $pending. No photos are kept.",
            "በዚህ ስልክ ${entries.size} ምርመራዎች፣ $pending ለማመሳሰል በመጠባበቅ ላይ። ፎቶዎች አይቀመጡም።",
        ),
        onBack = { model.go(Screen.HOME) },
        scroll = false,
        footer = {
            ActionButton(
                if (sync.running) t("Syncing", "በማመሳሰል ላይ") else t("Sync now", "አሁን አመሳስል"),
                enabled = !sync.running,
            ) { model.app.sync.request() }
        },
    ) {
        LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.weight(1f)) {
            broken?.let { index ->
                item {
                    Notice(
                        t("Records were changed", "መዝገቦች ተቀይረዋል"),
                        t(
                            "Record ${index + 1} does not match the one before it. Tell your supervisor.",
                            "መዝገብ ${index + 1} ከቀዳሚው ጋር አይዛመድም። ለተቆጣጣሪዎ ያሳውቁ።",
                        ),
                        R.drawable.ic_alert,
                        palette.danger,
                    )
                }
            }
            if (sync.offline || sync.problem != null) {
                item {
                    Notice(
                        if (sync.offline) t("Offline", "ከመስመር ውጭ") else t("The server refused to sync", "አገልጋዩ ማመሳሰልን አልተቀበለም"),
                        if (sync.offline) {
                            t("Records are safe here. They sync when the connection returns.", "መዝገቦቹ እዚህ ደህና ናቸው። ግንኙነቱ ሲመለስ ይመሳሰላሉ።")
                        } else {
                            sync.problem
                        },
                        R.drawable.ic_wifi,
                    )
                }
            }
            if (rejected > 0) {
                item {
                    Notice(
                        t("$rejected refused by the server", "$rejected በአገልጋዩ አልተቀበሉም"),
                        t(
                            "They stay on this phone and are sent again later. Tell your supervisor.",
                            "በዚህ ስልክ ላይ ይቆያሉ፤ በኋላ እንደገና ይላካሉ። ለተቆጣጣሪዎ ያሳውቁ።",
                        ),
                        R.drawable.ic_alert,
                    )
                }
            }
            if (entries.isEmpty()) {
                item { Caption(t("Completed checks appear here.", "የተጠናቀቁ ምርመራዎች እዚህ ይታያሉ።")) }
            }
            items(entries.asReversed(), key = AuditEntry::seq) { Entry(it) }
        }
    }
}

@Composable
private fun Entry(entry: AuditEntry) = Card {
    Row(horizontalArrangement = Arrangement.spacedBy(12.dp), modifier = Modifier.fillMaxWidth()) {
        Box(Modifier.weight(1f)) { Heading(decisionText(entry.decision)) }
        Caption(entry.at.shown())
    }
    val advice = if (entry.verdict == Verdict.CLEAR) t("Advice: clear", "ምክር፦ ችግር የለም") else t("Advice: review", "ምክር፦ ግምገማ")
    val state = when {
        entry.synced -> t("Synced", "ተመሳስሏል")
        entry.rejected -> t("Refused by the server", "በአገልጋዩ አልተቀበለም")
        else -> t("Waiting to sync", "ለማመሳሰል በመጠባበቅ ላይ")
    }
    val override = if (entry.overridden) t(", overridden", "፣ ተሽሯል") else ""
    Caption("${entry.issuingState.trimEnd('<')}  $advice$override")
    Caption(state, if (entry.synced) palette.accent else palette.warning)
}
