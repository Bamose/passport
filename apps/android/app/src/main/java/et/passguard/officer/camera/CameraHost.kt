package et.passguard.officer.camera

import android.util.Size
import androidx.activity.ComponentActivity
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageCapture
import androidx.camera.core.ImageCaptureException
import androidx.camera.core.ImageProxy
import androidx.camera.core.Preview
import androidx.camera.core.UseCase
import androidx.camera.core.resolutionselector.AspectRatioStrategy
import androidx.camera.core.resolutionselector.ResolutionSelector
import androidx.camera.core.resolutionselector.ResolutionStrategy
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import java.util.concurrent.Executors

class CameraHost(private val activity: ComponentActivity, private val onError: () -> Unit) {
    val view = PreviewView(activity).apply {
        implementationMode = PreviewView.ImplementationMode.COMPATIBLE
        scaleType = PreviewView.ScaleType.FILL_CENTER
    }

    private val worker = Executors.newSingleThreadExecutor()
    private var capture: ImageCapture? = null
    private var closed = false

    fun open(front: Boolean, frames: Size, still: Boolean, analyzer: ImageAnalysis.Analyzer) = provider {
        if (closed) {
            return@provider
        }
        val wanted = if (front) CameraSelector.DEFAULT_FRONT_CAMERA else CameraSelector.DEFAULT_BACK_CAMERA
        val selector = if (hasCamera(wanted)) wanted else availableCameraInfos.first().cameraSelector
        val preview = Preview.Builder().setResolutionSelector(near(frames)).build()
            .apply { surfaceProvider = view.surfaceProvider }
        val analysis = ImageAnalysis.Builder()
            .setResolutionSelector(near(frames))
            .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
            .build()
            .apply { setAnalyzer(worker, analyzer) }
        capture = if (still) {
            ImageCapture.Builder()
                .setResolutionSelector(near(STILL))
                .setCaptureMode(ImageCapture.CAPTURE_MODE_MINIMIZE_LATENCY)
                .build()
        } else {
            null
        }
        val uses: List<UseCase> = listOfNotNull(preview, analysis, capture)
        unbindAll()
        bindToLifecycle(activity, selector, *uses.toTypedArray())
    }

    fun takePicture(onPicture: (ImageProxy?) -> Unit) {
        val still = capture ?: return onPicture(null)
        still.takePicture(worker, object : ImageCapture.OnImageCapturedCallback() {
            override fun onCaptureSuccess(image: ImageProxy) = onPicture(image)

            override fun onError(exception: ImageCaptureException) = onPicture(null)
        })
    }

    fun close() {
        closed = true
        provider { unbindAll() }
        worker.shutdown()
    }

    private fun near(size: Size) = ResolutionSelector.Builder()
        .setAspectRatioStrategy(AspectRatioStrategy.RATIO_4_3_FALLBACK_AUTO_STRATEGY)
        .setResolutionStrategy(
            ResolutionStrategy(size, ResolutionStrategy.FALLBACK_RULE_CLOSEST_HIGHER_THEN_LOWER),
        )
        .build()

    private fun provider(block: ProcessCameraProvider.() -> Unit) {
        val future = ProcessCameraProvider.getInstance(activity)
        future.addListener({ runCatching { future.get().block() }.onFailure { onError() } }, activity.mainExecutor)
    }

    companion object {
        private val STILL = Size(3264, 2448)
    }
}
