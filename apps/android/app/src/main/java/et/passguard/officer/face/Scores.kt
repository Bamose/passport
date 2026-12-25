package et.passguard.officer.face

import et.passguard.officer.check.FaceScores
import kotlin.math.exp
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sqrt

const val ENGINE_VERSION = "onnx-yunet2023mar-sface2021dec-fasv2"
const val SAME_PERSON_COSINE = 0.363

private const val MATCH_SCALE = 0.8
private const val LIVENESS_SCALE = 2.7
private const val REAL_CLASS = 1

class FaceAnalysis(val embedding: FloatArray?, val liveness: Double?)

data class Crop(val left: Int, val top: Int, val width: Int, val height: Int)

fun round3(value: Double): Double = (value * 1000).roundToInt() / 1000.0

fun cosine(a: FloatArray, b: FloatArray): Double =
    a.indices.sumOf { a[it].toDouble() * b[it] }

fun normalize(vector: FloatArray): FloatArray {
    val norm = sqrt(vector.sumOf { it.toDouble() * it }).takeIf { it > 0 } ?: 1.0
    return FloatArray(vector.size) { (vector[it] / norm).toFloat() }
}

fun matchScore(a: FaceAnalysis?, b: FaceAnalysis?): Double? {
    val left = a?.embedding ?: return null
    val right = b?.embedding ?: return null
    return round3((cosine(left, right) / MATCH_SCALE).coerceIn(0.0, 1.0))
}

fun faceScores(page: FaceAnalysis?, chip: FaceAnalysis?, live: FaceAnalysis?) = FaceScores(
    printedVsChip = matchScore(page, chip),
    chipVsLive = matchScore(chip, live),
    printedVsLive = matchScore(page, live),
    liveness = live?.liveness?.let(::round3),
)

fun livenessCrop(width: Int, height: Int, box: Box): Crop {
    val maxX = width - 1.0
    val maxY = height - 1.0
    val scale = minOf(maxY / box.height, maxX / box.width, LIVENESS_SCALE)
    val w = box.width * scale
    val h = box.height * scale
    val left = min(max(box.x + box.width / 2 - w / 2, 0.0), maxX - w)
    val top = min(max(box.y + box.height / 2 - h / 2, 0.0), maxY - h)
    return Crop(
        max(0, left.roundToInt()),
        max(0, top.roundToInt()),
        max(1, w.roundToInt()),
        max(1, h.roundToInt()),
    )
}

fun realProbability(logits: FloatArray): Double {
    val peak = logits.max()
    val weights = logits.map { exp((it - peak).toDouble()) }
    return weights[REAL_CLASS] / weights.sum()
}
