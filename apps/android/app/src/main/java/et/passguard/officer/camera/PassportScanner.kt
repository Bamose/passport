package et.passguard.officer.camera

import android.graphics.Bitmap
import android.os.SystemClock
import androidx.annotation.OptIn
import androidx.camera.core.ExperimentalGetImage
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageProxy
import com.google.android.gms.tasks.Tasks
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import et.passguard.officer.face.upright
import et.passguard.officer.mrz.ParsedMrz
import et.passguard.officer.mrz.extractMrz
import et.passguard.officer.mrz.parseTd3

class PassportScanner(private val onFound: () -> Unit) : ImageAnalysis.Analyzer, AutoCloseable {
    private val reader = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)
    private var candidate: ParsedMrz? = null
    private var lastRun = 0L

    @Volatile
    private var found: ParsedMrz? = null

    @OptIn(ExperimentalGetImage::class)
    override fun analyze(image: ImageProxy) = image.use {
        val now = SystemClock.elapsedRealtime()
        val media = it.image
        if (found != null || media == null || now - lastRun < FRAME_GAP_MS) {
            return
        }
        lastRun = now
        val mrz = read(InputImage.fromMediaImage(media, it.imageInfo.rotationDegrees))?.takeIf(ParsedMrz::valid)
            ?: return
        if (mrz == candidate) {
            found = mrz
            onFound()
        }
        candidate = mrz
    }

    fun readStill(image: ImageProxy): Pair<Bitmap, ParsedMrz?> = image.use {
        val page = it.toBitmap().upright(it.imageInfo.rotationDegrees)
        page to (found ?: read(InputImage.fromBitmap(page, 0)))
    }

    fun reset() {
        candidate = null
        found = null
    }

    private fun read(input: InputImage): ParsedMrz? = runCatching {
        extractMrz(Tasks.await(reader.process(input)).text)?.let(::parseTd3)
    }.getOrNull()

    override fun close() = reader.close()

    companion object {
        private const val FRAME_GAP_MS = 150L
    }
}
