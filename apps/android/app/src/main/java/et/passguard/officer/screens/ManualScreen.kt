package et.passguard.officer.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import et.passguard.officer.OfficerModel
import et.passguard.officer.Screen
import et.passguard.officer.mrz.MrzInput
import et.passguard.officer.mrz.MrzKey
import et.passguard.officer.mrz.invalidFields
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.Body
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.controlShape
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.t

@Composable
fun ManualScreen(model: OfficerModel) {
    var value by remember { mutableStateOf(model.session.key ?: MrzKey("", "", "", "")) }
    var tried by remember { mutableStateOf(false) }
    val wrong = if (tried) invalidFields(value) else emptySet()
    Shell(
        title = t("Check the details", "መረጃውን ያረጋግጡ"),
        subtitle = t(
            "Copy these from the photo page. They unlock the chip.",
            "እነዚህን ከፎቶ ገጹ ይቅዱ። ቺፑን ይከፍታሉ።",
        ),
        step = 1,
        onBack = { model.go(Screen.SCAN) },
        onCancel = model::endCheck,
        footer = {
            ActionButton(t("Continue", "ቀጥል")) {
                tried = true
                if (invalidFields(value).isEmpty()) model.typed(value)
            }
        },
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(12.dp), modifier = Modifier.imePadding()) {
            if (wrong.isNotEmpty()) {
                Body(t("Check the highlighted fields", "የተለዩትን መስኮች ያረጋግጡ"), palette.danger)
            }
            Field(t("Passport number", "የፓስፖርት ቁጥር"), value.documentNumber, 9, MrzInput.DOCUMENT_NUMBER in wrong) {
                value = value.copy(documentNumber = it)
            }
            Field(t("Date of birth (YYMMDD)", "የትውልድ ቀን (ዓዓወወቀቀ)"), value.dateOfBirth, 6, MrzInput.DATE_OF_BIRTH in wrong, true) {
                value = value.copy(dateOfBirth = it)
            }
            Field(t("Expiry date (YYMMDD)", "የሚያበቃበት ቀን (ዓዓወወቀቀ)"), value.dateOfExpiry, 6, MrzInput.DATE_OF_EXPIRY in wrong, true) {
                value = value.copy(dateOfExpiry = it)
            }
            Field(t("Issuing country (3 letters)", "ያወጣው አገር (3 ፊደላት)"), value.issuingState, 3, MrzInput.ISSUING_STATE in wrong) {
                value = value.copy(issuingState = it)
            }
        }
    }
}

@Composable
private fun Field(label: String, value: String, length: Int, wrong: Boolean, digits: Boolean = false, onChange: (String) -> Unit) {
    OutlinedTextField(
        value = value,
        onValueChange = { typed -> onChange(typed.uppercase().filter { it in 'A'..'Z' || it in '0'..'9' }.take(length)) },
        label = { Text(label) },
        isError = wrong,
        singleLine = true,
        shape = controlShape,
        keyboardOptions = KeyboardOptions(
            capitalization = KeyboardCapitalization.Characters,
            autoCorrectEnabled = false,
            keyboardType = if (digits) KeyboardType.Number else KeyboardType.Password,
            imeAction = ImeAction.Next,
        ),
        modifier = Modifier.fillMaxWidth(),
    )
}
