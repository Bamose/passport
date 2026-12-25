package et.passguard.officer.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.size
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.unit.dp
import et.passguard.officer.MainActivity
import et.passguard.officer.OfficerModel
import et.passguard.officer.R
import et.passguard.officer.Screen
import et.passguard.officer.check.CheckSession
import et.passguard.officer.check.ChipClone
import et.passguard.officer.check.ChipSignature
import et.passguard.officer.chip.ChipNfc
import et.passguard.officer.chip.ChipReadException
import et.passguard.officer.chip.ReadProblem
import et.passguard.officer.chip.ReadStage
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.Body
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Caption
import et.passguard.officer.ui.Card
import et.passguard.officer.ui.Heading
import et.passguard.officer.ui.InfoRow
import et.passguard.officer.ui.Notice
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.photoShape
import et.passguard.officer.ui.t

@Composable
fun ChipScreen(model: OfficerModel, activity: MainActivity) {
    val session = model.session
    val done = session.chip != null
    var stage by remember { mutableStateOf(ReadStage.WAITING) }
    var problem by remember { mutableStateOf<ReadProblem?>(null) }
    var attempt by remember { mutableIntStateOf(0) }
    LaunchedEffect(attempt) {
        val key = session.key ?: return@LaunchedEffect
        if (model.session.chip != null) {
            return@LaunchedEffect
        }
        try {
            model.chipRead(ChipNfc(activity) { model.app.anchors }.read(key) { stage = it })
        } catch (error: ChipReadException) {
            problem = error.problem
        }
    }
    Shell(
        title = if (done) t("Passport holder", "የፓስፖርቱ ባለቤት") else t("Read the chip", "ቺፑን ያንብቡ"),
        subtitle = if (done) {
            t("Check these details match the traveller.", "መረጃው ከተጓዡ ጋር መመሳሰሉን ያረጋግጡ።")
        } else {
            t(
                "Place the passport flat on the back of the phone and hold still.",
                "ፓስፖርቱን በስልኩ ጀርባ ላይ በጠፍጣፋ ያስቀምጡ እና ሳያንቀሳቅሱ ይያዙ።",
            )
        },
        step = 2,
        onBack = { model.go(Screen.MANUAL) },
        onCancel = model::endCheck,
        footer = {
            if (done) {
                ActionButton(t("Continue", "ቀጥል")) { model.go(Screen.LIVE) }
            } else {
                if (problem != null) {
                    ActionButton(t("Try again", "እንደገና ሞክር")) {
                        problem = null
                        stage = ReadStage.WAITING
                        attempt++
                    }
                }
                ActionButton(t("Continue without chip", "ያለ ቺፕ ቀጥል"), ButtonKind.GHOST) { model.go(Screen.LIVE) }
            }
        },
    ) {
        val failed = problem
        when {
            done -> ChipDetails(session)
            failed != null -> ProblemNotice(failed) { model.endCheck(); model.go(Screen.PIN) }
            else -> Card {
                Row(horizontalArrangement = Arrangement.spacedBy(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    CircularProgressIndicator(color = palette.accent, modifier = Modifier.size(28.dp))
                    Body(stageText(stage))
                }
            }
        }
    }
}

@Composable
private fun ProblemNotice(problem: ReadProblem, onAdmin: () -> Unit) {
    Notice(t("Chip not read", "ቺፑ አልተነበበም"), problemText(problem), R.drawable.ic_alert)
    if (problem == ReadProblem.NFC_OFF) {
        ActionButton(t("Open settings with the admin PIN", "በአስተዳዳሪ ፒን ቅንብሮችን ክፈት"), ButtonKind.OUTLINE, onClick = onAdmin)
    }
}

@Composable
private fun ChipDetails(session: CheckSession) {
    val chip = session.chip ?: return
    Card {
        Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
            session.chipPhoto?.let {
                Image(
                    it.asImageBitmap(),
                    contentDescription = t("Chip photo", "የቺፕ ፎቶ"),
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.size(104.dp, 136.dp).clip(photoShape),
                )
            }
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Heading("${chip.givenNames} ${chip.surname}".trim())
                Caption(chip.documentNumber)
                if (session.chipPhoto == null) {
                    Caption(t("Chip photo unavailable", "የቺፕ ፎቶ የለም"), palette.warning)
                }
            }
        }
        InfoRow(t("Nationality", "ዜግነት"), chip.nationality)
        InfoRow(t("Date of birth", "የትውልድ ቀን"), chip.dateOfBirth)
        InfoRow(t("Expires", "የሚያበቃበት"), chip.dateOfExpiry)
        InfoRow(t("Signature", "ፊርማ"), signatureText(session.signature))
        InfoRow(t("Clone check", "የቅጂ ምርመራ"), cloneText(session.clone))
    }
}

@Composable
private fun stageText(stage: ReadStage) = when (stage) {
    ReadStage.WAITING -> t("Looking for the chip", "ቺፑ እየተፈለገ ነው")
    ReadStage.MOVED -> t("Passport moved. Place it back and hold still.", "ፓስፖርቱ ተንቀሳቅሷል። መልሰው ያስቀምጡ እና ሳያንቀሳቅሱ ይያዙ።")
    ReadStage.CONNECTING -> t("Chip found. Hold still.", "ቺፑ ተገኝቷል። ሳያንቀሳቅሱ ይያዙ።")
    ReadStage.UNLOCKING -> t("Opening the chip", "ቺፑ እየተከፈተ ነው")
    ReadStage.READING -> t("Reading the photo and details", "ፎቶው እና መረጃው እየተነበበ ነው")
    ReadStage.VERIFYING -> t("Checking the signature", "ፊርማው እየተረጋገጠ ነው")
}

@Composable
private fun problemText(problem: ReadProblem) = when (problem) {
    ReadProblem.NO_NFC -> t("This phone cannot read chips.", "ይህ ስልክ ቺፕ ማንበብ አይችልም።")
    ReadProblem.NFC_OFF -> t("NFC is off. An admin must turn it on.", "NFC ጠፍቷል። አስተዳዳሪ ማብራት አለበት።")
    ReadProblem.TIMEOUT -> t(
        "No chip was found. Move the phone slowly over the cover. Some passports have no chip.",
        "ቺፕ አልተገኘም። ስልኩን በሽፋኑ ላይ በዝግታ ያንቀሳቅሱ። አንዳንድ ፓስፖርቶች ቺፕ የላቸውም።",
    )
    ReadProblem.MOVED -> t("The passport moved. Try again and hold still.", "ፓስፖርቱ ተንቀሳቅሷል። እንደገና ይሞክሩ እና ሳያንቀሳቅሱ ይያዙ።")
    ReadProblem.WRONG_KEY -> t(
        "The passport details do not open this chip. Go back and check them.",
        "የፓስፖርቱ መረጃ ይህን ቺፕ አይከፍትም። ተመልሰው ያረጋግጡ።",
    )
    ReadProblem.UNREADABLE -> t("The chip answered but could not be read.", "ቺፑ ምላሽ ሰጥቷል፤ ነገር ግን ማንበብ አልተቻለም።")
}

@Composable
private fun signatureText(status: ChipSignature) = when (status) {
    ChipSignature.VERIFIED -> t("Verified", "ተረጋግጧል")
    ChipSignature.SIGNED_UNANCHORED -> t("Signed, issuer not confirmed", "ተፈርሟል፤ አውጪው አልተረጋገጠም")
    ChipSignature.UNVERIFIABLE -> t("Could not be checked", "ማረጋገጥ አልተቻለም")
    ChipSignature.FAILED -> t("Failed", "አልተሳካም")
    ChipSignature.NOT_READ -> t("Not read", "አልተነበበም")
}

@Composable
private fun cloneText(status: ChipClone) = when (status) {
    ChipClone.PASSED -> t("Passed", "አልፏል")
    ChipClone.FAILED -> t("Failed", "አልተሳካም")
    ChipClone.NOT_SUPPORTED -> t("Not supported by this chip", "ይህ ቺፕ አይደግፈውም")
    ChipClone.NOT_CHECKED -> t("Not checked", "አልተመረመረም")
}
