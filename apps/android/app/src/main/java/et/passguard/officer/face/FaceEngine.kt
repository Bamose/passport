package et.passguard.officer.face

import ai.onnxruntime.OnnxTensor
import ai.onnxruntime.OrtEnvironment
import ai.onnxruntime.OrtSession
import android.content.Context
import android.graphics.Bitmap
import java.nio.FloatBuffer
import kotlin.math.min
import kotlin.math.roundToInt

private const val DETECT_SIDE = 640
private const val LIVENESS_SIDE = 80
private const val THREADS = 2

class FaceEngine(private val context: Context) {
    private val environment = OrtEnvironment.getEnvironment().apply { setTelemetry(false) }
    private val detector by lazy { load("yunet.onnx") }
    private val embedder by lazy { load("sface.onnx") }
    private val liveness by lazy { load("minifasnet_v2.onnx") }

    private fun load(name: String): OrtSession {
        val options = OrtSession.SessionOptions().apply {
            setIntraOpNumThreads(THREADS)
            addConfigEntry("session.intra_op.allow_spinning", "0")
        }
        return environment.createSession(context.assets.open("models/$name").use { it.readBytes() }, options)
    }

    fun warm() {
        listOf(detector, embedder, liveness)
    }

    @Synchronized
    fun analyse(photo: Bitmap, withLiveness: Boolean): FaceAnalysis {
        val bitmap = photo.fitInside(MAX_SIDE)
        val face = detect(bitmap) ?: return FaceAnalysis(null, null)
        val live = if (withLiveness) livenessScore(bitmap, face) else null
        return FaceAnalysis(embed(bitmap.toRgb(), face), live)
    }

    private fun detect(bitmap: Bitmap): DetectedFace? {
        val ratio = min(DETECT_SIDE.toDouble() / bitmap.width, DETECT_SIDE.toDouble() / bitmap.height)
        val small = bitmap.scaled(
            (bitmap.width * ratio).roundToInt().coerceAtLeast(1),
            (bitmap.height * ratio).roundToInt().coerceAtLeast(1),
        )
        val outputs = run(detector, planarBgr(small.toRgb(), DETECT_SIDE), DETECT_SIDE)
        return decodeYunet(outputs::getValue, DETECT_SIDE, ratio)
    }

    private fun embed(image: RgbImage, face: DetectedFace): FloatArray =
        normalize(run(embedder, alignFace(image, face.landmarks), ALIGNED_SIDE).values.first())

    private fun livenessScore(bitmap: Bitmap, face: DetectedFace): Double {
        val crop = livenessCrop(bitmap.width, bitmap.height, face.box)
        val cut = Bitmap.createBitmap(
            bitmap,
            crop.left,
            crop.top,
            min(crop.width, bitmap.width - crop.left),
            min(crop.height, bitmap.height - crop.top),
        ).scaled(LIVENESS_SIDE, LIVENESS_SIDE)
        return realProbability(run(liveness, planarBgr(cut.toRgb(), LIVENESS_SIDE), LIVENESS_SIDE).values.first())
    }

    private fun run(session: OrtSession, input: FloatArray, side: Int): Map<String, FloatArray> {
        val shape = longArrayOf(1, 3, side.toLong(), side.toLong())
        return OnnxTensor.createTensor(environment, FloatBuffer.wrap(input), shape).use { tensor ->
            session.run(mapOf(session.inputNames.first() to tensor)).use { result ->
                result.associate { (name, value) ->
                    val buffer = (value as OnnxTensor).floatBuffer
                    name to FloatArray(buffer.remaining()).also(buffer::get)
                }
            }
        }
    }
}
