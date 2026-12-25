package et.passguard.officer

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import et.passguard.officer.chip.Portrait
import et.passguard.officer.face.FaceEngine
import et.passguard.officer.face.decodePortrait
import et.passguard.officer.face.faceScores
import kotlinx.coroutines.runBlocking
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assume.assumeTrue
import org.junit.Test
import org.junit.runner.RunWith

private const val TOLERANCE = 0.05

@RunWith(AndroidJUnit4::class)
class FaceEngineTest {
    private val tools = InstrumentationRegistry.getInstrumentation()
    private val engine = FaceEngine(tools.targetContext)

    private fun fixture(name: String) = tools.context.assets.open("faces/$name").use { it.readBytes() }

    private fun photo(name: String) = fixture(name).let { BitmapFactory.decodeByteArray(it, 0, it.size) }

    @Test
    fun scoresMatchTheServerEngine() {
        assumeTrue(tools.context.assets.list("faces").orEmpty().isNotEmpty())
        val chip = runBlocking { decodePortrait(tools.targetContext, Portrait(fixture("chip.j2k"), jpeg2000 = true)) }
        assertNotNull(chip)
        val scores = faceScores(
            page = engine.analyse(photo("page.jpg"), withLiveness = false),
            chip = engine.analyse(chip!!, withLiveness = false),
            live = engine.analyse(photo("live.jpg"), withLiveness = true),
        )
        val expected = JSONObject(fixture("expected.json").decodeToString())
        assertEquals(expected.getDouble("printedVsChip"), scores.printedVsChip!!, TOLERANCE)
        assertEquals(expected.getDouble("chipVsLive"), scores.chipVsLive!!, TOLERANCE)
        assertEquals(expected.getDouble("printedVsLive"), scores.printedVsLive!!, TOLERANCE)
        assertEquals(expected.getDouble("liveness"), scores.liveness!!, TOLERANCE)
        assertNull(scores.morphDifferential)
    }

    @Test
    fun aPictureWithoutAFaceHasNoScore() {
        val blank = Bitmap.createBitmap(640, 480, Bitmap.Config.ARGB_8888)
        val analysis = engine.analyse(blank, withLiveness = true)
        assertNull(analysis.embedding)
        assertNull(analysis.liveness)
    }

    @Test
    fun brokenJpeg2000IsRefused() {
        val broken = Portrait(ByteArray(64) { 7 }, jpeg2000 = true)
        assertNull(runBlocking { decodePortrait(tools.targetContext, broken) })
    }
}
