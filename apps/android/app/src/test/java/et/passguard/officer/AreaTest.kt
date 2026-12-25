package et.passguard.officer

import et.passguard.officer.kiosk.Area
import et.passguard.officer.kiosk.AreaState
import et.passguard.officer.kiosk.AreaStatus
import et.passguard.officer.kiosk.FIX_LIFE_MS
import et.passguard.officer.kiosk.Fix
import et.passguard.officer.kiosk.distanceM
import et.passguard.officer.kiosk.judge
import et.passguard.officer.kiosk.readArea
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class AreaTest {
    private val area = Area(8.9779, 38.7993, 300)

    private fun at(lat: Double, accuracyM: Float = 10f, ageMs: Long = 0, fake: Boolean = false) =
        judge(area, Fix(lat, area.lng, accuracyM, ageMs, fake))

    @Test
    fun `distance matches one degree of latitude and longitude`() {
        assertEquals(111_195.0, distanceM(Area(0.0, 0.0, 50), 1.0, 0.0), 5.0)
        assertEquals(55_597.0, distanceM(Area(60.0, 10.0, 50), 60.0, 11.0), 10.0)
        assertEquals(0.0, distanceM(area, area.lat, area.lng), 0.001)
    }

    @Test
    fun `near is inside and far is outside`() {
        assertEquals(AreaStatus.INSIDE, at(8.9797)?.status)
        assertEquals(AreaStatus.OUTSIDE, at(8.9900)?.status)
        assertEquals(1345.0, at(8.9900)!!.distanceM!!.toDouble(), 5.0)
    }

    @Test
    fun `the edge gives the officer the benefit of the accuracy`() {
        assertEquals(AreaStatus.OUTSIDE, at(8.9811, accuracyM = 10f)?.status)
        assertEquals(AreaStatus.INSIDE, at(8.9811, accuracyM = 80f)?.status)
    }

    @Test
    fun `vague and old positions decide nothing and fake ones block`() {
        assertNull(at(8.9779, accuracyM = 2_000f))
        assertNull(at(8.9779, ageMs = FIX_LIFE_MS + 1))
        assertEquals(AreaStatus.FAKE, at(8.9779, fake = true)?.status)
    }

    @Test
    fun `only inside or no area lets checks run`() {
        val open = AreaStatus.entries.filterNot { AreaState(it).blocked }
        assertEquals(listOf(AreaStatus.OFF, AreaStatus.INSIDE), open)
    }

    @Test
    fun `reads the area from the server`() {
        val json = JSONObject("""{"area":{"lat":8.9779,"lng":38.7993,"radiusM":300},"none":null}""")
        assertEquals(area, readArea(json.optJSONObject("area")))
        assertNull(readArea(json.optJSONObject("none")))
        assertNull(readArea(JSONObject("""{"lat":8.9}""")))
        assertFalse(AreaState(AreaStatus.OFF).blocked)
        assertTrue(AreaState(AreaStatus.SEARCHING).blocked)
    }
}
