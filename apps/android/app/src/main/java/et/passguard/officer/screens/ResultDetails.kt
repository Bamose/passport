package et.passguard.officer.screens

import android.graphics.Bitmap
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import et.passguard.officer.check.CheckResult
import et.passguard.officer.check.CheckSession
import et.passguard.officer.check.Light
import et.passguard.officer.check.LightKey
import et.passguard.officer.ui.Body
import et.passguard.officer.ui.Caption
import et.passguard.officer.ui.Card
import et.passguard.officer.ui.Heading
import et.passguard.officer.ui.lightColor
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.photoShape
import et.passguard.officer.ui.t

@Composable
fun ResultDetails(session: CheckSession, result: CheckResult) {
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
        val tile = Modifier.weight(1f)
        Photo(session.page, t("Printed", "የታተመ"), t("No photo", "ፎቶ የለም"), tile)
        Photo(session.chipPhoto, t("Chip", "ቺፕ"), if (session.chip == null) t("No chip", "ቺፕ የለም") else t("No photo", "ፎቶ የለም"), tile)
        Photo(session.live?.photo, t("Live", "የተጓዥ"), t("No photo", "ፎቶ የለም"), tile)
    }
    Card {
        Heading(t("Why", "ምክንያቶች"))
        result.evaluation.reasons.sortedBy { it.light != Light.RED }.forEach { reason ->
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                Dot(reason.light, Modifier.padding(top = 7.dp))
                Body(t(reason.en, reason.am))
            }
        }
    }
    Card {
        Heading(t("Checks", "ምርመራዎች"))
        result.evaluation.lights.forEach { (key, light) -> LightRow(key, light) }
    }
}

@Composable
private fun LightRow(key: LightKey, light: Light) {
    Row(
        horizontalArrangement = Arrangement.spacedBy(12.dp),
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Dot(light)
        Body(lightName(key), modifier = Modifier.weight(1f))
        Text(lightText(light), color = lightColor(light), fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
private fun Dot(light: Light, modifier: Modifier = Modifier) =
    Box(modifier.size(10.dp).clip(CircleShape).background(lightColor(light)))

@Composable
private fun Photo(photo: Bitmap?, label: String, missing: String, modifier: Modifier) {
    Column(verticalArrangement = Arrangement.spacedBy(6.dp), modifier = modifier) {
        Box(
            contentAlignment = Alignment.Center,
            modifier = Modifier.fillMaxWidth().aspectRatio(0.78f).clip(photoShape).background(palette.fill),
        ) {
            if (photo == null) {
                Caption(missing)
            } else {
                Image(
                    photo.asImageBitmap(),
                    contentDescription = label,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.matchParentSize(),
                )
            }
        }
        Caption(label)
    }
}

@Composable
private fun lightName(key: LightKey) = when (key) {
    LightKey.SIGNATURE -> t("Chip signature", "የቺፕ ፊርማ")
    LightKey.CLONE -> t("Chip clone check", "የቺፕ ቅጂ ምርመራ")
    LightKey.PRINTED_VS_CHIP -> t("Printed photo and chip", "የታተመ ፎቶ እና ቺፕ")
    LightKey.CHIP_VS_LIVE -> t("Traveller and chip", "ተጓዥ እና ቺፕ")
    LightKey.PRINTED_VS_LIVE -> t("Printed photo and traveller", "የታተመ ፎቶ እና ተጓዥ")
    LightKey.MORPH -> t("Morph check", "የተቀላቀለ ፎቶ ምርመራ")
}

@Composable
private fun lightText(light: Light) = when (light) {
    Light.GREEN -> t("Passed", "አልፏል")
    Light.AMBER -> t("Look closer", "በደንብ ይመልከቱ")
    Light.RED -> t("Failed", "አልተሳካም")
    Light.GREY -> t("Not checked", "አልተመረመረም")
}
