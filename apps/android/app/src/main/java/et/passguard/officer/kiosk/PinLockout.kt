package et.passguard.officer.kiosk

import kotlin.math.min

interface BootClock {
    val elapsedMs: Long
    val bootCount: Int
}

interface PinState {
    var failures: Int
    var lock: PinLock?
}

data class PinLock(val untilElapsedMs: Long, val durationMs: Long, val bootCount: Int)

class PinLockout(private val state: PinState, private val clock: BootClock) {
    fun remainingMs(): Long {
        val lock = state.lock ?: return 0
        if (lock.bootCount != clock.bootCount) {
            state.lock = lock.copy(
                untilElapsedMs = clock.elapsedMs + lock.durationMs,
                bootCount = clock.bootCount,
            )
            return lock.durationMs
        }
        return (lock.untilElapsedMs - clock.elapsedMs).coerceIn(0, lock.durationMs)
    }

    fun beginAttempt(): Boolean {
        if (remainingMs() > 0) {
            return false
        }
        val failures = state.failures + 1
        state.failures = failures
        state.lock = if (failures >= FREE_TRIES) {
            val wait = min(FIRST_WAIT_MS shl (failures - FREE_TRIES).coerceAtMost(MAX_DOUBLINGS), MAX_WAIT_MS)
            PinLock(clock.elapsedMs + wait, wait, clock.bootCount)
        } else {
            null
        }
        return true
    }

    fun succeeded() {
        state.failures = 0
        state.lock = null
    }

    companion object {
        const val FREE_TRIES = 5
        const val FIRST_WAIT_MS = 60_000L
        const val MAX_WAIT_MS = 60 * 60_000L
        private const val MAX_DOUBLINGS = 10
    }
}
