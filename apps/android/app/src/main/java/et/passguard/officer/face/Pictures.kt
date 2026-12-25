package et.passguard.officer.face

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Matrix
import dev.keiji.jp2k.Jp2kDecoder
import et.passguard.officer.chip.Portrait
import kotlinx.coroutines.withTimeoutOrNull

private const val DECODE_TIMEOUT_MS = 20_000L

suspend fun decodePortrait(context: Context, portrait: Portrait): Bitmap? {
    if (!portrait.jpeg2000) {
        return BitmapFactory.decodeByteArray(portrait.bytes, 0, portrait.bytes.size)
    }
    val decoder = Jp2kDecoder()
    return try {
        withTimeoutOrNull(DECODE_TIMEOUT_MS) {
            decoder.init(context)
            decoder.decodeImage(portrait.bytes)
        }
    } catch (error: Exception) {
        if (error is kotlinx.coroutines.CancellationException) throw error
        null
    } finally {
        runCatching { decoder.close() }
    }
}

fun Bitmap.upright(degrees: Int): Bitmap {
    if (degrees == 0) {
        return this
    }
    val matrix = Matrix().apply { postRotate(degrees.toFloat()) }
    return Bitmap.createBitmap(this, 0, 0, width, height, matrix, true)
}
