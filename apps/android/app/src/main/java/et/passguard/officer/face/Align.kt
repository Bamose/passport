package et.passguard.officer.face

import kotlin.math.floor

const val ALIGNED_SIDE = 112

data class Point(val x: Double, val y: Double)

data class Similarity(val a: Double, val b: Double, val tx: Double, val ty: Double)

val FACE_TEMPLATE = listOf(
    Point(38.2946, 51.6963),
    Point(73.5318, 51.5014),
    Point(56.0252, 71.7366),
    Point(41.5493, 92.3655),
    Point(70.7299, 92.2041),
)

fun similarity(source: List<Point>): Similarity {
    val mx = source.sumOf { it.x } / source.size
    val my = source.sumOf { it.y } / source.size
    val tx = FACE_TEMPLATE.sumOf { it.x } / FACE_TEMPLATE.size
    val ty = FACE_TEMPLATE.sumOf { it.y } / FACE_TEMPLATE.size
    var dot = 0.0
    var cross = 0.0
    var norm = 0.0
    source.zip(FACE_TEMPLATE).forEach { (from, to) ->
        val sx = from.x - mx
        val sy = from.y - my
        dot += sx * (to.x - tx) + sy * (to.y - ty)
        cross += sx * (to.y - ty) - sy * (to.x - tx)
        norm += sx * sx + sy * sy
    }
    val a = dot / norm
    val b = cross / norm
    return Similarity(a, b, tx - (a * mx - b * my), ty - (b * mx + a * my))
}

private fun RgbImage.sample(x: Double, y: Double, shift: Int): Float {
    val x0 = floor(x).toInt()
    val y0 = floor(y).toInt()
    val fx = x - x0
    val fy = y - y0
    val top = channel(x0, y0, shift) * (1 - fx) + channel(x0 + 1, y0, shift) * fx
    val bottom = channel(x0, y0 + 1, shift) * (1 - fx) + channel(x0 + 1, y0 + 1, shift) * fx
    return (top * (1 - fy) + bottom * fy).toFloat()
}

fun alignFace(image: RgbImage, landmarks: List<Point>): FloatArray {
    val (a, b, tx, ty) = similarity(landmarks)
    val det = a * a + b * b
    val plane = ALIGNED_SIDE * ALIGNED_SIDE
    val out = FloatArray(plane * 3)
    for (v in 0 until ALIGNED_SIDE) {
        for (u in 0 until ALIGNED_SIDE) {
            val du = u - tx
            val dv = v - ty
            val x = (a * du + b * dv) / det
            val y = (-b * du + a * dv) / det
            val at = v * ALIGNED_SIDE + u
            out[at] = image.sample(x, y, 16)
            out[plane + at] = image.sample(x, y, 8)
            out[2 * plane + at] = image.sample(x, y, 0)
        }
    }
    return out
}
