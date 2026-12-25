package et.passguard.officer

import et.passguard.officer.kiosk.BootClock
import et.passguard.officer.kiosk.PinHash
import et.passguard.officer.kiosk.PinLock
import et.passguard.officer.kiosk.PinLockout
import et.passguard.officer.kiosk.PinProblem
import et.passguard.officer.kiosk.PinState
import et.passguard.officer.kiosk.pinOrder
import et.passguard.officer.kiosk.pinProblem
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

private const val MINUTE = 60_000L

class PinTest {
    private class FakeClock(override var elapsedMs: Long = 1_000, override var bootCount: Int = 1) : BootClock

    private class FakeState(override var failures: Int = 0, override var lock: PinLock? = null) : PinState

    private val clock = FakeClock()
    private val state = FakeState()
    private val lockout get() = PinLockout(state, clock)

    private fun fail(times: Int) = repeat(times) { assertTrue(lockout.beginAttempt()) }

    @Test
    fun `four wrong tries are free and the fifth locks for a minute`() {
        fail(4)
        assertEquals(0, lockout.remainingMs())
        fail(1)
        assertEquals(MINUTE, lockout.remainingMs())
        assertFalse(lockout.beginAttempt())
    }

    @Test
    fun `each further wrong try doubles the wait up to an hour`() {
        fail(5)
        val waits = (1..8).map {
            clock.elapsedMs += lockout.remainingMs()
            fail(1)
            lockout.remainingMs() / MINUTE
        }
        assertEquals(listOf(2L, 4, 8, 16, 32, 60, 60, 60), waits)
    }

    @Test
    fun `blocked tries do not count or extend the wait`() {
        fail(5)
        repeat(10) { assertFalse(lockout.beginAttempt()) }
        assertEquals(5, state.failures)
        assertEquals(MINUTE, lockout.remainingMs())
    }

    @Test
    fun `a reboot restarts the wait instead of clearing it`() {
        fail(5)
        clock.elapsedMs = 500
        clock.bootCount = 2
        assertEquals(MINUTE, lockout.remainingMs())
        clock.elapsedMs += MINUTE
        assertEquals(0, lockout.remainingMs())
    }

    @Test
    fun `an attempt counts before the PIN is compared`() {
        assertTrue(lockout.beginAttempt())
        assertEquals(1, state.failures)
    }

    @Test
    fun `the right PIN clears failures`() {
        fail(4)
        lockout.succeeded()
        assertEquals(0, state.failures)
        fail(4)
        assertEquals(0, lockout.remainingMs())
    }

    @Test
    fun `the hash is salted and matches only its PIN`() {
        val first = PinHash.create("284917", iterations = 1_000)
        val second = PinHash.create("284917", iterations = 1_000)
        assertTrue(first.matches("284917"))
        assertFalse(first.matches("284918"))
        assertFalse(first.hash.contentEquals(second.hash))
    }

    @Test
    fun `short, repeated and sequential PINs are refused`() {
        assertEquals(PinProblem.LENGTH, pinProblem("12345"))
        assertEquals(PinProblem.TOO_SIMPLE, pinProblem("000000"))
        assertEquals(PinProblem.TOO_SIMPLE, pinProblem("123456"))
        assertEquals(PinProblem.TOO_SIMPLE, pinProblem("987654"))
        assertNull(pinProblem("284917"))
    }

    @Test
    fun `a PIN set in the console opens the phone`() {
        val order = pinOrder(orders(iterations = 210_000))
        assertEquals(3, order?.version)
        assertTrue(order!!.pin.matches("482915"))
        assertFalse(order.pin.matches("482916"))
    }

    @Test
    fun `missing, weak and broken console PINs are ignored`() {
        assertNull(pinOrder(JSONObject("""{"lockEnabled":true,"pin":null}""")))
        assertNull(pinOrder(orders(iterations = 1_000)))
        assertNull(pinOrder(orders(iterations = 210_000, hash = "AAAA")))
        assertNull(pinOrder(orders(iterations = 210_000, hash = "not base64")))
    }

    private fun orders(iterations: Int, hash: String = "oCxuMSXPIS/tLDCNKeBmnFSc43dLJ79+E8wUD+7xOAk=") = JSONObject().put(
        "pin",
        JSONObject()
            .put("version", 3)
            .put("salt", "BwcHBwcHBwcHBwcHBwcHBw==")
            .put("hash", hash)
            .put("iterations", iterations),
    )
}
