package et.passguard.officer.chip

import android.app.Activity
import android.nfc.NfcAdapter
import et.passguard.officer.mrz.MrzKey
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeout
import java.security.cert.X509Certificate
import java.util.concurrent.atomic.AtomicBoolean

enum class NfcState { READY, OFF, MISSING }

fun nfcState(activity: Activity): NfcState {
    val adapter = NfcAdapter.getDefaultAdapter(activity) ?: return NfcState.MISSING
    return if (adapter.isEnabled) NfcState.READY else NfcState.OFF
}

class ChipNfc(private val activity: Activity, private val anchors: () -> List<X509Certificate>) {
    suspend fun read(key: MrzKey, onStage: (ReadStage) -> Unit): ChipRead {
        val adapter = NfcAdapter.getDefaultAdapter(activity) ?: throw ChipReadException(ReadProblem.NO_NFC)
        if (!adapter.isEnabled) {
            throw ChipReadException(ReadProblem.NFC_OFF)
        }
        val found = CompletableDeferred<ChipRead>()
        val busy = AtomicBoolean(false)
        onStage(ReadStage.WAITING)
        try {
            adapter.enableReaderMode(activity, { tag ->
                if (busy.compareAndSet(false, true)) {
                    runCatching { readChip(tag, key, anchors(), onStage) }
                        .onSuccess(found::complete)
                        .onFailure { error ->
                            if ((error as? ChipReadException)?.problem == ReadProblem.MOVED) {
                                onStage(ReadStage.MOVED)
                                busy.set(false)
                            } else {
                                found.completeExceptionally(error)
                            }
                        }
                }
            }, FLAGS, null)
            return withTimeout(TIMEOUT_MS) { found.await() }
        } catch (error: TimeoutCancellationException) {
            throw ChipReadException(ReadProblem.TIMEOUT, error)
        } finally {
            withContext(Dispatchers.Main.immediate) {
                runCatching { adapter.disableReaderMode(activity) }
            }
        }
    }

    companion object {
        private const val TIMEOUT_MS = 60_000L
        private const val FLAGS = NfcAdapter.FLAG_READER_NFC_A or
            NfcAdapter.FLAG_READER_NFC_B or
            NfcAdapter.FLAG_READER_SKIP_NDEF_CHECK
    }
}
