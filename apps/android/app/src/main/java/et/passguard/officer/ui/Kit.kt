package et.passguard.officer.ui

import androidx.annotation.DrawableRes
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

enum class ButtonKind { PRIMARY, OUTLINE, GHOST, DANGER }

@Composable
fun ActionButton(
    label: String,
    kind: ButtonKind = ButtonKind.PRIMARY,
    enabled: Boolean = true,
    onClick: () -> Unit,
) {
    val color = when (kind) {
        ButtonKind.PRIMARY -> palette.onAccent
        ButtonKind.OUTLINE -> palette.foreground
        ButtonKind.GHOST -> palette.accent
        ButtonKind.DANGER -> palette.danger
    }
    val shape = Modifier
        .fillMaxWidth()
        .alpha(if (enabled) 1f else 0.45f)
        .clip(controlShape)
    val filled = when (kind) {
        ButtonKind.PRIMARY -> shape.background(palette.accent)
        ButtonKind.GHOST -> shape
        else -> shape.background(palette.surface).border(1.dp, if (kind == ButtonKind.DANGER) color else palette.border, controlShape)
    }
    Box(
        contentAlignment = Alignment.Center,
        modifier = filled
            .clickable(enabled = enabled, role = Role.Button, onClick = onClick)
            .heightIn(min = 56.dp)
            .padding(horizontal = 16.dp, vertical = 12.dp),
    ) {
        Text(label, color = color, fontSize = 17.sp, fontWeight = FontWeight.SemiBold, textAlign = TextAlign.Center)
    }
}

@Composable
fun IconAction(@DrawableRes icon: Int, label: String, modifier: Modifier = Modifier, tint: Color = palette.foreground, onClick: () -> Unit) {
    Box(
        contentAlignment = Alignment.Center,
        modifier = modifier
            .size(48.dp)
            .clip(CircleShape)
            .clickable(role = Role.Button, onClickLabel = label, onClick = onClick),
    ) {
        Icon(painterResource(icon), contentDescription = label, tint = tint, modifier = Modifier.size(26.dp))
    }
}

@Composable
fun Card(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) {
    Column(
        verticalArrangement = Arrangement.spacedBy(12.dp),
        modifier = modifier
            .fillMaxWidth()
            .clip(cardShape)
            .background(palette.surface)
            .border(BorderStroke(1.dp, palette.border), cardShape)
            .padding(18.dp),
        content = content,
    )
}

@Composable
fun Heading(text: String) = Text(text, color = palette.foreground, fontSize = 18.sp, fontWeight = FontWeight.SemiBold)

@Composable
fun Body(text: String, color: Color = palette.foreground, modifier: Modifier = Modifier) =
    Text(text, color = color, fontSize = 16.sp, lineHeight = 23.sp, modifier = modifier)

@Composable
fun Caption(text: String, color: Color = palette.muted, modifier: Modifier = Modifier) =
    Text(text, color = color, fontSize = 14.sp, lineHeight = 20.sp, modifier = modifier)

@Composable
fun Notice(title: String, body: String? = null, @DrawableRes icon: Int, color: Color = palette.warning) {
    Card {
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Icon(painterResource(icon), contentDescription = null, tint = color, modifier = Modifier.size(24.dp))
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(title, color = palette.foreground, fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
                if (body != null) {
                    Caption(body)
                }
            }
        }
    }
}

@Composable
fun InfoRow(label: String, value: String) {
    Row(horizontalArrangement = Arrangement.spacedBy(16.dp), modifier = Modifier.fillMaxWidth()) {
        Caption(label, modifier = Modifier.weight(1f))
        Text(value, color = palette.foreground, fontSize = 14.sp, lineHeight = 20.sp, textAlign = TextAlign.End, modifier = Modifier.weight(1.4f))
    }
}

@Composable
fun Choice(label: String, caption: String? = null, selected: Boolean, onClick: () -> Unit) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier
            .fillMaxWidth()
            .clip(controlShape)
            .border(1.dp, if (selected) palette.accent else palette.border, controlShape)
            .selectable(selected = selected, role = Role.RadioButton, onClick = onClick)
            .heightIn(min = 52.dp)
            .padding(horizontal = 16.dp, vertical = 10.dp),
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Body(label)
            if (caption != null) {
                Caption(caption)
            }
        }
        if (selected) {
            Icon(painterResource(et.passguard.officer.R.drawable.ic_check), contentDescription = null, tint = palette.accent)
        }
    }
}
