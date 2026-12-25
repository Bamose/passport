package et.passguard.officer.face

import android.graphics.Bitmap
import kotlin.math.roundToInt

const val MAX_SIDE = 1280

class RgbImage(val pixels: IntArray, val width: Int, val height: Int) {
    fun channel(x: Int, y: Int, shift: Int): Int =
        if (x < 0 || y < 0 || x >= width || y >= height) 0 else (pixels[y * width + x] shr shift) and 0xFF
}

fun Bitmap.toRgb(): RgbImage {
    val pixels = IntArray(width * height)
    getPixels(pixels, 0, width, 0, 0, width, height)
    return RgbImage(pixels, width, height)
}

fun Bitmap.fitInside(side: Int): Bitmap {
    val ratio = side.toFloat() / maxOf(width, height)
    if (ratio >= 1f) {
        return this
    }
    return scaled((width * ratio).roundToInt().coerceAtLeast(1), (height * ratio).roundToInt().coerceAtLeast(1))
}

fun Bitmap.scaled(toWidth: Int, toHeight: Int): Bitmap {
    var current = this
    while (current.width >= toWidth * 2 && current.height >= toHeight * 2) {
        current = Bitmap.createScaledBitmap(current, current.width / 2, current.height / 2, true)
    }
    return Bitmap.createScaledBitmap(current, toWidth, toHeight, true)
}

fun planarBgr(image: RgbImage, side: Int): FloatArray {
    val plane = side * side
    val out = FloatArray(plane * 3)
    for (y in 0 until image.height) {
        for (x in 0 until image.width) {
            val pixel = image.pixels[y * image.width + x]
            val at = y * side + x
            out[at] = (pixel and 0xFF).toFloat()
            out[plane + at] = ((pixel shr 8) and 0xFF).toFloat()
            out[2 * plane + at] = ((pixel shr 16) and 0xFF).toFloat()
        }
    }
    return out
}
