package et.passguard.officer.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import et.passguard.officer.R

private const val STEPS = 4

@Composable
fun Shell(
    title: String,
    subtitle: String? = null,
    step: Int? = null,
    onBack: (() -> Unit)? = null,
    onCancel: (() -> Unit)? = null,
    scroll: Boolean = true,
    footer: (@Composable ColumnScope.() -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    Box(
        contentAlignment = Alignment.TopCenter,
        modifier = Modifier.fillMaxSize().background(palette.background).safeDrawingPadding(),
    ) {
        Column(modifier = Modifier.fillMaxSize().widthIn(max = 640.dp)) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier.fillMaxWidth().heightIn(min = 56.dp).padding(horizontal = 8.dp),
            ) {
                if (onBack != null) {
                    IconAction(R.drawable.ic_arrow_left, t("Back", "ተመለስ"), onClick = onBack)
                }
                Box(modifier = Modifier.weight(1f).padding(horizontal = 8.dp)) {
                    if (step != null) Progress(step)
                }
                if (onCancel != null) {
                    CancelAction(onCancel)
                }
            }
            val body = Modifier.weight(1f).fillMaxWidth().padding(horizontal = 20.dp)
            Column(
                verticalArrangement = Arrangement.spacedBy(16.dp),
                modifier = if (scroll) body.verticalScroll(rememberScrollState()) else body,
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(title, color = palette.foreground, fontSize = 28.sp, lineHeight = 34.sp, fontWeight = FontWeight.Bold)
                    if (subtitle != null) {
                        Body(subtitle, palette.muted)
                    }
                }
                content()
                Box(Modifier.height(8.dp))
            }
            if (footer != null) {
                Column(
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 20.dp, vertical = 12.dp),
                    content = footer,
                )
            }
        }
    }
}

@Composable
private fun Progress(step: Int) {
    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
        repeat(STEPS) { index ->
            Box(
                Modifier
                    .weight(1f)
                    .height(4.dp)
                    .clip(CircleShape)
                    .background(if (index < step) palette.accent else palette.border),
            )
        }
    }
}

@Composable
private fun CancelAction(onCancel: () -> Unit) {
    var asking by remember { mutableStateOf(false) }
    IconAction(R.drawable.ic_x, t("Cancel check", "ምርመራውን ሰርዝ")) { asking = true }
    if (asking) {
        Confirm(
            title = t("Cancel this check?", "ይህን ምርመራ ይሰርዙ?"),
            body = t(
                "Nothing is saved. Photos from this check are deleted.",
                "ምንም አይቀመጥም። የዚህ ምርመራ ፎቶዎች ይሰረዛሉ።",
            ),
            yes = t("Cancel check", "ምርመራውን ሰርዝ"),
            no = t("Keep going", "ቀጥል"),
            onNo = { asking = false },
            onYes = onCancel,
        )
    }
}

@Composable
fun Confirm(title: String, body: String, yes: String, no: String, onNo: () -> Unit, onYes: () -> Unit) = AlertDialog(
    onDismissRequest = onNo,
    title = { Text(title) },
    text = { Body(body) },
    containerColor = palette.surface,
    tonalElevation = 0.dp,
    confirmButton = { ActionButton(yes, ButtonKind.DANGER, onClick = onYes) },
    dismissButton = { ActionButton(no, ButtonKind.GHOST, onClick = onNo) },
)
