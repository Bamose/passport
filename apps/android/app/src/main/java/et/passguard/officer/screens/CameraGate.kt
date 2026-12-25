package et.passguard.officer.screens

import android.Manifest
import android.content.pm.PackageManager
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.ContextCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import et.passguard.officer.MainActivity
import et.passguard.officer.R
import et.passguard.officer.camera.CameraHost
import et.passguard.officer.ui.ActionButton
import et.passguard.officer.ui.ButtonKind
import et.passguard.officer.ui.Notice
import et.passguard.officer.ui.cardShape
import et.passguard.officer.ui.t
import androidx.compose.foundation.background

@Composable
fun cameraAllowed(activity: MainActivity): Boolean {
    fun granted() = ContextCompat.checkSelfPermission(activity, Manifest.permission.CAMERA) ==
        PackageManager.PERMISSION_GRANTED
    var allowed by remember { mutableStateOf(granted()) }
    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) { allowed = granted() }
    return allowed
}

@Composable
fun CameraNeeded(onAdmin: () -> Unit) {
    val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) {}
    LaunchedEffect(Unit) { ask.launch(Manifest.permission.CAMERA) }
    Notice(
        title = t("Camera access needed", "የካሜራ ፈቃድ ያስፈልጋል"),
        body = t(
            "Photos are used only for this check and are deleted afterwards.",
            "ፎቶዎቹ ለዚህ ምርመራ ብቻ ያገለግላሉ፤ ከዚያ በኋላ ይሰረዛሉ።",
        ),
        icon = R.drawable.ic_alert,
    )
    ActionButton(t("Allow camera", "ለካሜራ ፈቃድ ስጥ")) { ask.launch(Manifest.permission.CAMERA) }
    ActionButton(t("Open settings with the admin PIN", "በአስተዳዳሪ ፒን ቅንብሮችን ክፈት"), ButtonKind.GHOST, onClick = onAdmin)
}

@Composable
fun CameraFailed(onRetry: () -> Unit) {
    Notice(
        title = t("The camera did not start", "ካሜራው አልተከፈተም"),
        body = t("Try again. If it still fails, restart the phone.", "እንደገና ይሞክሩ። ካልሰራ ስልኩን እንደገና ያስነሱ።"),
        icon = R.drawable.ic_alert,
    )
    ActionButton(t("Try again", "እንደገና ሞክር"), onClick = onRetry)
}

@Composable
fun ColumnScope.CameraView(host: CameraHost, overlay: @Composable BoxScope.() -> Unit) {
    Box(Modifier.weight(1f).fillMaxWidth().clip(cardShape).background(Color.Black)) {
        AndroidView(factory = { host.view }, modifier = Modifier.fillMaxSize())
        overlay()
    }
}
