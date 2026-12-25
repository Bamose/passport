package et.passguard.officer.screens

import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import et.passguard.officer.Comparison
import et.passguard.officer.OfficerModel
import et.passguard.officer.R
import et.passguard.officer.Screen
import et.passguard.officer.check.CheckResult
import et.passguard.officer.check.Decision
import et.passguard.officer.check.OverrideReason
import et.passguard.officer.check.Verdict
import et.passguard.officer.check.needsOverrideReason
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Card
import et.passguard.officer.ui.Choice
import et.passguard.officer.ui.Heading
import et.passguard.officer.ui.Notice
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.t

@Composable
fun ResultScreen(model: OfficerModel) {
    var overriding by remember { mutableStateOf<Decision?>(null) }
    val ready = (model.comparison as? Comparison.Ready)?.result
    val decision = overriding
    if (ready != null && decision != null) {
        OverrideScreen(model, decision) { overriding = null }
        return
    }
    val choose = { chosen: Decision ->
        if (ready != null && needsOverrideReason(ready.evaluation.verdict, chosen)) {
            overriding = chosen
        } else {
            model.decide(chosen, null)
        }
    }
    Shell(
        title = when {
            ready == null -> t("Comparing faces", "ፊቶች እየተነጻጸሩ ነው")
            ready.evaluation.verdict == Verdict.CLEAR -> t("No concerns found", "ችግር አልተገኘም")
            else -> t("Review needed", "ግምገማ ያስፈልጋል")
        },
        step = 4,
        onBack = { model.go(Screen.LIVE) },
        onCancel = model::endCheck,
        footer = if (ready == null) null else ({ DecisionButtons(ready, model.saving, choose) }),
    ) {
        when (model.comparison) {
            Comparison.Running -> Busy()
            Comparison.Failed -> {
                Notice(
                    t("The faces could not be compared", "ፊቶቹን ማነጻጸር አልተቻለም"),
                    t(
                        "Try again, or inspect the passport by hand.",
                        "እንደገና ይሞክሩ፣ ወይም ፓስፖርቱን በእጅ ይመርምሩ።",
                    ),
                    R.drawable.ic_alert,
                )
                ActionButton(t("Try again", "እንደገና ሞክር"), onClick = model::compare)
            }
            is Comparison.Ready -> ready?.let { ResultDetails(model.session, it) }
        }
        SaveFailed(model.saveFailed)
    }
}

@Composable
private fun DecisionButtons(result: CheckResult, saving: Boolean, choose: (Decision) -> Unit) {
    val clear = result.evaluation.verdict == Verdict.CLEAR
    val admit = @Composable {
        ActionButton(t("Admit", "ፍቀድ"), if (clear) ButtonKind.PRIMARY else ButtonKind.OUTLINE, !saving) {
            choose(Decision.ADMIT)
        }
    }
    val refer = @Composable {
        ActionButton(
            t("Refer to secondary", "ለሁለተኛ ደረጃ ምርመራ አስተላልፍ"),
            if (clear) ButtonKind.OUTLINE else ButtonKind.PRIMARY,
            !saving,
        ) { choose(Decision.REFER) }
    }
    if (clear) {
        admit()
        refer()
    } else {
        refer()
        admit()
    }
}

@Composable
private fun OverrideScreen(model: OfficerModel, decision: Decision, onBack: () -> Unit) {
    var reason by remember { mutableStateOf<OverrideReason?>(null) }
    Shell(
        title = if (decision == Decision.ADMIT) {
            t("Why admit against the advice?", "ምክሩን በመቃወም ለምን ይፈቅዳሉ?")
        } else {
            t("Why refer against the advice?", "ምክሩን በመቃወም ለምን ያስተላልፋሉ?")
        },
        subtitle = t(
            "A reason is required and recorded with the check.",
            "ምክንያት ያስፈልጋል፤ ከምርመራው ጋር ይመዘገባል።",
        ),
        step = 4,
        onBack = onBack,
        footer = {
            ActionButton(
                if (decision == Decision.ADMIT) t("Admit", "ፍቀድ") else t("Refer to secondary", "ለሁለተኛ ደረጃ ምርመራ አስተላልፍ"),
                enabled = reason != null && !model.saving,
            ) { model.decide(decision, reason) }
        },
    ) {
        SaveFailed(model.saveFailed)
        OverrideReason.entries.forEach { option ->
            Choice(t(option.en, option.am), selected = option == reason) { reason = option }
        }
    }
}

@Composable
private fun ColumnScope.SaveFailed(shown: Boolean) {
    if (shown) {
        Notice(
            t("Could not record", "መመዝገብ አልተቻለም"),
            t(
                "The decision was not saved. Try again, or open History and check the records.",
                "ውሳኔው አልተቀመጠም። እንደገና ይሞክሩ፣ ወይም ታሪክን ከፍተው መዝገቦቹን ያረጋግጡ።",
            ),
            R.drawable.ic_alert,
            palette.danger,
        )
    }
}

@Composable
private fun Busy() = Card { Heading(t("This takes a few seconds", "ይህ ጥቂት ሰከንዶች ይወስዳል")) }
