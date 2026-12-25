package et.passguard.officer.screens

import android.util.Size
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import et.passguard.officer.MainActivity
import et.passguard.officer.OfficerModel
import et.passguard.officer.Screen
import et.passguard.officer.camera.CameraHost
import et.passguard.officer.camera.PassportScanner
import et.passguard.officer.mrz.ParsedMrz
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.photoShape
import et.passguard.officer.ui.t

private val SCAN_FRAMES = Size(1920, 1440)
private const val PAGE_RATIO = 125f / 88f
private const val BAND = 0.26f

@Composable
fun ScanScreen(model: OfficerModel, activity: MainActivity) {
    val allowed = cameraAllowed(activity)
    var attempt by remember { mutableIntStateOf(0) }
    var failed by remember { mutableStateOf(false) }
    var busy by remember { mutableStateOf(false) }
    var missed by remember { mutableStateOf(false) }
    val scanner = remember(allowed, attempt) { if (allowed) ScanSession(activity, model, { failed = true }, { busy = it }, { missed = it }) else null }
    DisposableEffect(scanner) { onDispose { scanner?.close() } }
    Shell(
        title = t("Scan the passport", "ፓስፖርቱን ስካን ያድርጉ"),
        subtitle = when {
            missed -> t("Photo not taken. Hold the phone steady and try again.", "ፎቶ አልተነሳም። ስልኩን ሳያንቀሳቅሱ ይያዙ እና እንደገና ይሞክሩ።")
            busy -> t("Reading passport. Hold still.", "ፓስፖርቱ እየተነበበ ነው። ሳያንቀሳቅሱ ይያዙ።")
            else -> t(
                "Fit the photo page in the frame, with the two text lines in the band.",
                "የፎቶ ገጹን በክፈፉ ውስጥ ያስገቡ፤ ሁለቱ መስመሮች በተሰመረው ቦታ ይሁኑ።",
            )
        },
        step = 1,
        onCancel = model::endCheck,
        scroll = scanner == null || failed,
        footer = {
            if (scanner != null && !failed) {
                ActionButton(t("Take photo", "ፎቶ አንሳ"), enabled = !busy) { scanner.capture() }
            }
            ActionButton(t("Enter details by hand", "መረጃውን በእጅ ያስገቡ"), ButtonKind.GHOST) { model.scanned(null, null) }
        },
    ) {
        when {
            scanner == null -> CameraNeeded { model.endCheck(); model.go(Screen.PIN) }
            failed -> CameraFailed { failed = false; attempt++ }
            else -> key(scanner) { CameraView(scanner.host) { PageFrame(Modifier.align(Alignment.Center)) } }
        }
    }
}

@Composable
private fun PageFrame(modifier: Modifier) {
    Box(
        modifier
            .padding(12.dp)
            .fillMaxWidth()
            .aspectRatio(PAGE_RATIO)
            .clip(photoShape)
            .border(2.dp, Color.White, photoShape),
    ) {
        Box(
            contentAlignment = Alignment.Center,
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
                .fillMaxHeight(BAND)
                .background(Color.White.copy(alpha = 0.18f)),
        ) {
            Text(t("Text lines here", "መስመሮቹ እዚህ"), color = Color.White, fontSize = 14.sp)
        }
    }
}

private class ScanSession(
    private val activity: MainActivity,
    private val model: OfficerModel,
    onError: () -> Unit,
    private val onBusy: (Boolean) -> Unit,
    private val onMissed: (Boolean) -> Unit,
) {
    val host = CameraHost(activity, onError)
    private val scanner = PassportScanner { activity.runOnUiThread(::capture) }
    private var working = false
    private var closed = false

    init {
        host.open(front = false, frames = SCAN_FRAMES, still = true, analyzer = scanner)
    }

    fun capture() {
        if (working || closed) {
            return
        }
        working = true
        onBusy(true)
        onMissed(false)
        host.takePicture { image ->
            val read = image?.let { runCatching { scanner.readStill(it) }.getOrNull() }
            activity.runOnUiThread { finish(read) }
        }
    }

    private fun finish(read: Pair<android.graphics.Bitmap, ParsedMrz?>?) {
        working = false
        if (closed) {
            return
        }
        onBusy(false)
        if (read == null) {
            scanner.reset()
            onMissed(true)
        } else {
            model.scanned(read.first, read.second)
        }
    }

    fun close() {
        closed = true
        host.close()
        scanner.close()
    }
}
