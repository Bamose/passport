package et.passguard.officer.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import et.passguard.officer.R
import et.passguard.officer.kiosk.PIN_LENGTH

private val ROWS = listOf("123", "456", "789", " 0<")

@Composable
fun PinPad(enabled: Boolean, onPin: (String) -> Unit) {
    var value by remember { mutableStateOf("") }
    val entered = t("${value.length} of $PIN_LENGTH digits entered", "ከ$PIN_LENGTH ${value.length} አሃዞች ገብተዋል")
    fun press(key: Char) {
        value = if (key == '<') value.dropLast(1) else value + key
        if (value.length == PIN_LENGTH) {
            val pin = value
            value = ""
            onPin(pin)
        }
    }
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(28.dp),
        modifier = Modifier.fillMaxWidth().alpha(if (enabled) 1f else 0.4f),
    ) {
        Row(
            horizontalArrangement = Arrangement.spacedBy(16.dp),
            modifier = Modifier.padding(top = 12.dp).semantics(mergeDescendants = true) { contentDescription = entered },
        ) {
            repeat(PIN_LENGTH) { index ->
                val filled = index < value.length
                Box(
                    Modifier
                        .size(18.dp)
                        .clip(CircleShape)
                        .background(if (filled) palette.accent else palette.background)
                        .border(1.5.dp, if (filled) palette.accent else palette.muted, CircleShape),
                )
            }
        }
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            ROWS.forEach { row ->
                Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    row.forEach { key -> Key(key, enabled, Modifier.weight(1f)) { press(key) } }
                }
            }
        }
    }
}

@Composable
private fun Key(key: Char, enabled: Boolean, modifier: Modifier, onPress: () -> Unit) {
    if (key == ' ') {
        Box(modifier)
        return
    }
    Box(
        contentAlignment = Alignment.Center,
        modifier = modifier
            .height(68.dp)
            .clip(controlShape)
            .background(palette.fill)
            .clickable(enabled = enabled, role = Role.Button, onClick = onPress),
    ) {
        if (key == '<') {
            Icon(
                painterResource(R.drawable.ic_backspace),
                contentDescription = t("Delete", "ሰርዝ"),
                tint = palette.foreground,
                modifier = Modifier.size(28.dp),
            )
        } else {
            Text(key.toString(), color = palette.foreground, fontSize = 28.sp, fontWeight = FontWeight.Medium)
        }
    }
}
