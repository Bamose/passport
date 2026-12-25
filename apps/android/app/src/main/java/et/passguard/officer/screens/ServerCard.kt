package et.passguard.officer.screens

import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import et.passguard.officer.OfficerModel
import et.passguard.officer.data.isServerUrl
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Caption
import et.passguard.officer.ui.Card
import et.passguard.officer.ui.Heading
import et.passguard.officer.ui.controlShape
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.t

@Composable
fun ServerCard(model: OfficerModel) {
    val settings by model.app.settings.current.collectAsState()
    val sync by model.app.sync.current.collectAsState()
    var url by remember { mutableStateOf(settings.apiUrl) }
    var key by remember { mutableStateOf("") }
    val valid = isServerUrl(url)
    Card {
        Heading(t("Server", "አገልጋይ"))
        val problem = sync.problem
        when {
            settings.signedRequests -> Caption(
                t("Connected. This phone signs its own records.", "ተገናኝቷል። ይህ ስልክ መዝገቦቹን ራሱ ይፈርማል።"),
                palette.accent,
            )
            problem != null -> Caption(
                t("Not connected: $problem", "አልተገናኘም፦ $problem"),
                palette.warning,
            )
            settings.hasApiKey -> Caption(t("An access key is saved.", "የመዳረሻ ቁልፍ ተቀምጧል።"))
            else -> Caption(t("Enter the access key once to connect this phone.", "ይህን ስልክ ለማገናኘት የመዳረሻ ቁልፉን አንድ ጊዜ ያስገቡ።"))
        }
        OutlinedTextField(
            value = url,
            onValueChange = { url = it },
            label = { Text(t("Address", "አድራሻ")) },
            isError = !valid,
            singleLine = true,
            shape = controlShape,
            keyboardOptions = KeyboardOptions(autoCorrectEnabled = false, keyboardType = KeyboardType.Uri),
            modifier = Modifier.fillMaxWidth(),
        )
        OutlinedTextField(
            value = key,
            onValueChange = { key = it },
            label = { Text(t("Access key", "የመዳረሻ ቁልፍ")) },
            singleLine = true,
            shape = controlShape,
            visualTransformation = PasswordVisualTransformation(),
            keyboardOptions = KeyboardOptions(autoCorrectEnabled = false, keyboardType = KeyboardType.Password),
            modifier = Modifier.fillMaxWidth(),
        )
        ActionButton(t("Save and connect", "አስቀምጥ እና አገናኝ"), ButtonKind.OUTLINE, enabled = valid && !sync.running) {
            model.app.settings.setServer(url, key)
            key = ""
            model.app.sync.serverChanged()
        }
    }
}
