package et.passguard.officer.camera

import android.graphics.Bitmap
import android.os.SystemClock
import androidx.annotation.OptIn
import androidx.camera.core.ExperimentalGetImage
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageProxy
import com.google.android.gms.tasks.Tasks
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.face.Face
import com.google.mlkit.vision.face.FaceDetection
import com.google.mlkit.vision.face.FaceDetectorOptions
import et.passguard.officer.face.FaceAnalysis
import et.passguard.officer.face.FaceEngine
import et.passguard.officer.face.SAME_PERSON_COSINE
import et.passguard.officer.face.cosine
import et.passguard.officer.face.upright
import kotlin.math.abs

enum class LiveHint { NO_FACE, CLOSER, BACK, STRAIGHT, LIGHT, HOLD, TURN, ERROR }

class LiveCapture(val photo: Bitmap, val analysis: FaceAnalysis)

class LiveFace(
    private val engine: () -> FaceEngine,
    private val onHint: (LiveHint) -> Unit,
    private val onDone: (LiveCapture) -> Unit,
) : ImageAnalysis.Analyzer, AutoCloseable {
    private val detector = FaceDetection.getClient(
        FaceDetectorOptions.Builder()
            .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_FAST)
            .setMinFaceSize(SEEN_FACE)
            .build(),
    )
    private var front: LiveCapture? = null
    private var steady = 0
    private var missing = 0
    private var lastRun = 0L
    private var finished = false

    override fun analyze(image: ImageProxy) = image.use {
        val now = SystemClock.elapsedRealtime()
        if (finished || now - lastRun < FRAME_GAP_MS) {
            return
        }
        lastRun = now
        onHint(runCatching { step(it) }.getOrDefault(LiveHint.ERROR))
    }

    @OptIn(ExperimentalGetImage::class)
    private fun step(image: ImageProxy): LiveHint {
        val media = image.image ?: return LiveHint.ERROR
        val degrees = image.imageInfo.rotationDegrees
        val face = Tasks.await(detector.process(InputImage.fromMediaImage(media, degrees)))
            .maxByOrNull { it.boundingBox.width() }
        if (face == null) {
            return lost()
        }
        missing = 0
        val width = if (degrees % 180 == 0) image.width else image.height
        val problem = distance(face, width) ?: if (isDark(image)) LiveHint.LIGHT else null
        if (problem != null) {
            steady = 0
            return problem
        }
        val captured = front
        return if (captured == null) lookStraight(image, face) else turn(image, face, captured)
    }

    private fun lost(): LiveHint {
        steady = 0
        missing++
        if (missing >= LOST_FRAMES) {
            front = null
        }
        return LiveHint.NO_FACE
    }

    private fun distance(face: Face, width: Int): LiveHint? = when {
        face.boundingBox.width() < width * MIN_FACE -> LiveHint.CLOSER
        face.boundingBox.width() > width * MAX_FACE -> LiveHint.BACK
        else -> null
    }

    private fun lookStraight(image: ImageProxy, face: Face): LiveHint {
        if (abs(face.headEulerAngleY) > MAX_YAW || abs(face.headEulerAngleX) > MAX_PITCH) {
            steady = 0
            return LiveHint.STRAIGHT
        }
        steady++
        if (steady < STEADY_FRAMES) {
            return LiveHint.HOLD
        }
        val photo = frame(image)
        val analysis = engine().analyse(photo, withLiveness = true)
        if (analysis.embedding == null) {
            return LiveHint.HOLD
        }
        front = LiveCapture(photo, analysis)
        return LiveHint.TURN
    }

    private fun turn(image: ImageProxy, face: Face, captured: LiveCapture): LiveHint {
        if (abs(face.headEulerAngleY) !in TURN_FROM..TURN_TO) {
            return LiveHint.TURN
        }
        val turned = engine().analyse(frame(image), withLiveness = false).embedding ?: return LiveHint.TURN
        if (cosine(turned, captured.analysis.embedding!!) >= SAME_PERSON_COSINE) {
            finished = true
            onDone(captured)
        } else {
            front = null
            steady = 0
        }
        return LiveHint.TURN
    }

    private fun frame(image: ImageProxy) = image.toBitmap().upright(image.imageInfo.rotationDegrees)

    private fun isDark(image: ImageProxy): Boolean {
        val plane = image.planes[0]
        var sum = 0L
        var count = 0
        for (y in 0 until image.height step LIGHT_STEP) {
            for (x in 0 until image.width step LIGHT_STEP) {
                sum += plane.buffer.get(y * plane.rowStride + x * plane.pixelStride).toInt() and 0xFF
                count++
            }
        }
        return sum / count.coerceAtLeast(1) < DARK
    }

    override fun close() = detector.close()

    companion object {
        private const val SEEN_FACE = 0.2f
        private const val MIN_FACE = 0.3f
        private const val MAX_FACE = 0.85f
        private const val MAX_YAW = 15f
        private const val MAX_PITCH = 22f
        private const val TURN_FROM = 12f
        private const val TURN_TO = 35f
        private const val STEADY_FRAMES = 3
        private const val LOST_FRAMES = 5
        private const val FRAME_GAP_MS = 120L
        private const val LIGHT_STEP = 32
        private const val DARK = 45
    }
}
