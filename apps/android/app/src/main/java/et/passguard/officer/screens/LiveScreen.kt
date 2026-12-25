package et.passguard.officer.screens

import android.util.Size
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.GenericShape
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
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import et.passguard.officer.MainActivity
import et.passguard.officer.OfficerModel
import et.passguard.officer.Screen
import et.passguard.officer.camera.CameraHost
import et.passguard.officer.camera.LiveFace
import et.passguard.officer.camera.LiveHint
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.controlShape
import et.passguard.officer.ui.t

private val LIVE_FRAMES = Size(1280, 960)
private val Oval = GenericShape { size, _ -> addOval(Rect(0f, 0f, size.width, size.height)) }

@Composable
fun LiveScreen(model: OfficerModel, activity: MainActivity) {
    val allowed = cameraAllowed(activity)
    var front by remember { mutableStateOf(false) }
    var attempt by remember { mutableIntStateOf(0) }
    var failed by remember { mutableStateOf(false) }
    var hint by remember { mutableStateOf(LiveHint.NO_FACE) }
    val live = remember(allowed, attempt, front) {
        if (allowed) LiveSession(activity, model, front, { failed = true }, { hint = it }) else null
    }
    DisposableEffect(live) { onDispose { live?.close() } }
    Shell(
        title = t("Check the traveller's face", "የተጓዡን ፊት ይመርምሩ"),
        subtitle = t(
            "Point the camera at the traveller. They look straight, then turn their head.",
            "ካሜራውን ወደ ተጓዡ ያዙሩ። ተጓዡ ቀጥ ብሎ ያያል፣ ከዚያ ጭንቅላቱን ያዞራል።",
        ),
        step = 3,
        onBack = { model.go(Screen.CHIP) },
        onCancel = model::endCheck,
        scroll = live == null || failed,
        footer = {
            if (live != null && !failed) {
                ActionButton(t("Switch camera", "ካሜራ ቀይር"), ButtonKind.OUTLINE) { front = !front }
            }
            ActionButton(t("Continue without face check", "ያለ ፊት ምርመራ ቀጥል"), ButtonKind.GHOST) { model.liveDone(null) }
        },
    ) {
        when {
            live == null -> CameraNeeded { model.endCheck(); model.go(Screen.PIN) }
            failed -> CameraFailed { failed = false; attempt++ }
            else -> key(live) {
                CameraView(live.host) {
                    val ready = hint == LiveHint.HOLD || hint == LiveHint.TURN
                    Box(
                        Modifier
                            .align(Alignment.Center)
                            .padding(16.dp)
                            .fillMaxHeight(0.72f)
                            .aspectRatio(0.76f, matchHeightConstraintsFirst = true)
                            .border(4.dp, if (ready) Color(0xFF6EE7B7) else Color.White, Oval),
                    )
                    Text(
                        hintText(hint),
                        color = Color.White,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.SemiBold,
                        textAlign = TextAlign.Center,
                        modifier = Modifier
                            .align(Alignment.BottomCenter)
                            .padding(12.dp)
                            .fillMaxWidth()
                            .background(Color.Black.copy(alpha = 0.65f), controlShape)
                            .padding(12.dp)
                            .semantics { liveRegion = LiveRegionMode.Polite },
                    )
                }
            }
        }
    }
}

@Composable
private fun hintText(hint: LiveHint) = when (hint) {
    LiveHint.NO_FACE -> t("No face seen", "ፊት አይታይም")
    LiveHint.CLOSER -> t("Move closer", "ይቅረቡ")
    LiveHint.BACK -> t("Move back", "ይራቁ")
    LiveHint.STRAIGHT -> t("Look straight at the camera", "ካሜራውን ቀጥ ብለው ይመልከቱ")
    LiveHint.LIGHT -> t("Too dark. Move to more light.", "ጨለማ ነው። ወደ ብርሃን ይሂዱ።")
    LiveHint.HOLD -> t("Hold still", "ሳይንቀሳቀሱ ይቆዩ")
    LiveHint.TURN -> t("Now turn the head slowly to one side", "አሁን ጭንቅላትዎን በዝግታ ወደ አንድ ጎን ያዙሩ")
    LiveHint.ERROR -> t("The face check has a problem", "የፊት ምርመራው ችግር አለበት")
}

private class LiveSession(
    activity: MainActivity,
    model: OfficerModel,
    front: Boolean,
    onError: () -> Unit,
    onHint: (LiveHint) -> Unit,
) {
    val host = CameraHost(activity, onError)
    private var closed = false
    private val faces = LiveFace(
        engine = { model.app.faces },
        onHint = { hint -> activity.runOnUiThread { if (!closed) onHint(hint) } },
        onDone = { capture -> activity.runOnUiThread { if (!closed) model.liveDone(capture) } },
    )

    init {
        host.open(front, LIVE_FRAMES, still = false, analyzer = faces)
    }

    fun close() {
        closed = true
        host.close()
        faces.close()
    }
}
