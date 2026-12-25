package et.passguard.officer

import et.passguard.officer.face.Box
import et.passguard.officer.face.FACE_TEMPLATE
import et.passguard.officer.face.FaceAnalysis
import et.passguard.officer.face.Point
import et.passguard.officer.face.decodeYunet
import et.passguard.officer.face.faceScores
import et.passguard.officer.face.livenessCrop
import et.passguard.officer.face.similarity
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import kotlin.math.ln

private const val SIZE = 64

class FaceMathTest {
    private class Hit(val stride: Int, val index: Int, val scale: Double)

    private fun outputs(vararg hits: Hit): (String) -> FloatArray {
        val data = mutableMapOf<String, FloatArray>()
        listOf(8, 16, 32).forEach { stride ->
            val cells = (SIZE / stride) * (SIZE / stride)
            data["cls_$stride"] = FloatArray(cells)
            data["obj_$stride"] = FloatArray(cells)
            data["bbox_$stride"] = FloatArray(cells * 4)
            data["kps_$stride"] = FloatArray(cells * 10)
        }
        hits.forEach {
            data.getValue("cls_${it.stride}")[it.index] = 0.9f
            data.getValue("obj_${it.stride}")[it.index] = 0.9f
            data.getValue("bbox_${it.stride}")[it.index * 4 + 2] = ln(it.scale).toFloat()
            data.getValue("bbox_${it.stride}")[it.index * 4 + 3] = ln(it.scale).toFloat()
        }
        return data::getValue
    }

    @Test
    fun `landmarks already on the template give the identity transform`() {
        val result = similarity(FACE_TEMPLATE)
        assertEquals(1.0, result.a, 1e-9)
        assertEquals(0.0, result.b, 1e-9)
        assertEquals(0.0, result.tx, 1e-9)
        assertEquals(0.0, result.ty, 1e-9)
    }

    @Test
    fun `a face twice the size and shifted is scaled back onto the template`() {
        val result = similarity(FACE_TEMPLATE.map { Point(it.x * 2 + 100, it.y * 2 + 40) })
        assertEquals(0.5, result.a, 1e-9)
        assertEquals(-50.0, result.tx, 1e-9)
        assertEquals(-20.0, result.ty, 1e-9)
    }

    @Test
    fun `the liveness crop stays inside the photo near an edge`() {
        val crop = livenessCrop(400, 300, Box(5.0, 5.0, 100.0, 100.0))
        assertEquals(0, crop.left)
        assertEquals(0, crop.top)
        assertTrue(crop.left + crop.width <= 400 && crop.top + crop.height <= 300)
    }

    @Test
    fun `no confident cell means no face`() = assertNull(decodeYunet(outputs(), SIZE, 1.0))

    @Test
    fun `the largest confident face wins and maps back to the photo`() {
        val face = decodeYunet(outputs(Hit(8, 0, 1.0), Hit(32, 3, 1.5)), SIZE, 0.5)
        assertNotNull(face)
        assertEquals(16.0, face!!.box.x, 1e-3)
        assertEquals(96.0, face.box.width, 1e-3)
        assertEquals(0.9, face.score, 1e-6)
    }

    @Test
    fun `scores follow the cosine scale and stay missing without a face`() {
        val a = FaceAnalysis(floatArrayOf(1f, 0f), 0.98765)
        val b = FaceAnalysis(floatArrayOf(0.4f, 0.9165f), null)
        val scores = faceScores(page = b, chip = FaceAnalysis(null, null), live = a)
        assertEquals(0.5, scores.printedVsLive!!, 1e-9)
        assertNull(scores.printedVsChip)
        assertNull(scores.chipVsLive)
        assertEquals(0.988, scores.liveness!!, 1e-9)
        assertNull(scores.morphDifferential)
    }
}
