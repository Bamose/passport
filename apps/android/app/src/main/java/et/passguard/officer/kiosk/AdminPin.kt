package et.passguard.officer.kiosk

import android.content.Context
import android.os.SystemClock
import android.provider.Settings
import android.util.Base64
import et.passguard.officer.data.Store
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext

class AdminPin(context: Context, private val store: Store) {
    private val attempts = Mutex()
    private val lockout = PinLockout(StoredPinState(store), DeviceClock(context))

    val isSet: Boolean get() = store.read(PIN) != null

    val version: Int get() = store.read(VERSION)?.toInt() ?: 0

    val fromConsole: Boolean get() = store.read(SOURCE) == CONSOLE

    fun remainingMs(): Long = lockout.remainingMs()

    suspend fun set(pin: String) = withContext(Dispatchers.Default) {
        save(PinHash.create(pin))
        store.write(SOURCE, null)
    }

    fun install(order: PinOrder) {
        save(order.pin)
        store.write(SOURCE, CONSOLE)
        store.write(VERSION, order.version.toString())
    }

    private fun save(made: PinHash) {
        store.write(PIN, "${encode(made.salt)}:${made.iterations}:${encode(made.hash)}")
        lockout.succeeded()
    }

    suspend fun check(pin: String): Boolean = attempts.withLock {
        withContext(Dispatchers.Default) {
            val stored = store.read(PIN)?.let(::parse)
            if (stored == null || !lockout.beginAttempt()) {
                return@withContext false
            }
            stored.matches(pin).also { if (it) lockout.succeeded() }
        }
    }

    private fun parse(value: String): PinHash {
        val (salt, iterations, hash) = value.split(":")
        return PinHash(decode(salt), iterations.toInt(), decode(hash))
    }

    private fun encode(bytes: ByteArray) = Base64.encodeToString(bytes, Base64.NO_WRAP)

    private fun decode(text: String) = Base64.decode(text, Base64.NO_WRAP)

    companion object {
        private const val PIN = "adminPin"
        const val VERSION = "pinVersion"
        private const val SOURCE = "pinSource"
        private const val CONSOLE = "console"
    }
}

private class DeviceClock(private val context: Context) : BootClock {
    override val elapsedMs: Long get() = SystemClock.elapsedRealtime()
    override val bootCount: Int
        get() = Settings.Global.getInt(context.contentResolver, Settings.Global.BOOT_COUNT, 0)
}

private class StoredPinState(private val store: Store) : PinState {
    override var failures: Int
        get() = store.read("pinFailures")?.toInt() ?: 0
        set(value) = store.write("pinFailures", value.toString())

    override var lock: PinLock?
        get() = store.read("pinLock")?.split(":")?.let { (until, duration, boot) ->
            PinLock(until.toLong(), duration.toLong(), boot.toInt())
        }
        set(value) = store.write("pinLock", value?.run { "$untilElapsedMs:$durationMs:$bootCount" })
}
