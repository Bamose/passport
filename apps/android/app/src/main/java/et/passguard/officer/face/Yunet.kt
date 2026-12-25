package et.passguard.officer.face

import kotlin.math.exp
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sqrt

data class Box(val x: Double, val y: Double, val width: Double, val height: Double) {
    val area: Double get() = width * height
}

data class DetectedFace(val box: Box, val landmarks: List<Point>, val score: Double)

private val STRIDES = intArrayOf(8, 16, 32)
private const val MIN_SCORE = 0.6
private const val NMS_IOU = 0.3

private fun iou(a: Box, b: Box): Double {
    val x = max(0.0, min(a.x + a.width, b.x + b.width) - max(a.x, b.x))
    val y = max(0.0, min(a.y + a.height, b.y + b.height) - max(a.y, b.y))
    val inter = x * y
    return inter / (a.area + b.area - inter)
}

private fun candidates(read: (String) -> FloatArray, stride: Int, size: Int, ratio: Double): List<DetectedFace> {
    val columns = size / stride
    val cls = read("cls_$stride")
    val obj = read("obj_$stride")
    val box = read("bbox_$stride")
    val points = read("kps_$stride")
    return cls.indices.mapNotNull { i ->
        val score = sqrt(cls[i].toDouble().coerceIn(0.0, 1.0) * obj[i].toDouble().coerceIn(0.0, 1.0))
        if (score < MIN_SCORE) {
            return@mapNotNull null
        }
        val column = i % columns
        val row = i / columns
        val width = exp(box[i * 4 + 2].toDouble()) * stride
        val height = exp(box[i * 4 + 3].toDouble()) * stride
        val cx = (column + box[i * 4]) * stride
        val cy = (row + box[i * 4 + 1]) * stride
        DetectedFace(
            box = Box((cx - width / 2) / ratio, (cy - height / 2) / ratio, width / ratio, height / ratio),
            landmarks = List(5) { p ->
                Point(
                    (points[i * 10 + p * 2] + column) * stride / ratio,
                    (points[i * 10 + p * 2 + 1] + row) * stride / ratio,
                )
            },
            score = score,
        )
    }
}

fun decodeYunet(read: (String) -> FloatArray, size: Int, ratio: Double): DetectedFace? {
    val kept = mutableListOf<DetectedFace>()
    STRIDES.flatMap { candidates(read, it, size, ratio) }
        .sortedByDescending { it.score }
        .forEach { face -> if (kept.all { iou(face.box, it.box) < NMS_IOU }) kept += face }
    return kept.maxByOrNull { it.box.area }
}
