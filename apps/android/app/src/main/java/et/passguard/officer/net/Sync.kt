package et.passguard.officer.net

import android.content.Context
import android.net.ConnectivityManager
import android.net.Network
import et.passguard.officer.data.AuditEntry
import et.passguard.officer.data.AuditLog
import et.passguard.officer.data.SettingsStore
import et.passguard.officer.data.uploadBody
import et.passguard.officer.kiosk.KioskLink
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

data class SyncState(val running: Boolean = false, val offline: Boolean = false, val problem: String? = null)

class Sync(
    private val scope: CoroutineScope,
    private val log: AuditLog,
    private val settings: SettingsStore,
    private val api: Api,
    private val kiosk: KioskLink,
) {
    private val requests = Channel<Unit>(Channel.CONFLATED)
    private val state = MutableStateFlow(SyncState())
    private var retry: Job? = null
    private var retries = 0
    private var enrolled = false
    val current: StateFlow<SyncState> = state

    fun start(context: Context) {
        scope.launch { for (request in requests) run() }
        context.getSystemService(ConnectivityManager::class.java)
            .registerDefaultNetworkCallback(object : ConnectivityManager.NetworkCallback() {
                override fun onAvailable(network: Network) = request()
            })
    }

    fun request() {
        requests.trySend(Unit)
    }

    fun serverChanged() {
        enrolled = false
        kiosk.load()
        request()
    }

    private suspend fun run() {
        state.value = state.value.copy(running = true)
        retry?.cancel()
        try {
            withContext(Dispatchers.IO) { enrolOnce() }
            reportKiosk()
            check(log.brokenRecord() == null) { "The local record chain is broken." }
            log.entries.value.filter { !it.synced }.forEach { upload(it) }
            retries = 0
            state.value = SyncState()
        } catch (error: CancellationException) {
            throw error
        } catch (error: Exception) {
            state.value = SyncState(offline = error !is ApiException, problem = error.message)
            retryLater()
        }
    }

    private fun enrolOnce() {
        if (settings.current.value.signedRequests || enrolled) {
            return
        }
        if (api.enrol()) {
            settings.setSignedRequests(true)
        }
        enrolled = true
    }

    private suspend fun reportKiosk() {
        val report = kiosk.report()
        if (report == null || !settings.current.value.signedRequests) {
            return
        }
        try {
            val newPin = withContext(Dispatchers.IO) { kiosk.apply(api.reportKiosk(report)) }
            if (newPin) {
                request()
            }
        } catch (_: ApiException) {
            return
        }
    }

    private suspend fun upload(entry: AuditEntry) {
        try {
            withContext(Dispatchers.IO) { api.submit(uploadBody(entry.body), entry.clientId) }
            log.mark(entry.seq, synced = true, rejected = false)
        } catch (error: ApiException) {
            if (error.transient) {
                throw error
            }
            log.mark(entry.seq, synced = false, rejected = true)
        }
    }

    private fun retryLater() {
        val wait = (FIRST_RETRY_MS shl retries.coerceAtMost(MAX_DOUBLINGS)).coerceAtMost(MAX_RETRY_MS)
        retries++
        retry = scope.launch {
            delay(wait)
            request()
        }
    }

    companion object {
        private const val FIRST_RETRY_MS = 30_000L
        private const val MAX_RETRY_MS = 30 * 60_000L
        private const val MAX_DOUBLINGS = 6
    }
}
