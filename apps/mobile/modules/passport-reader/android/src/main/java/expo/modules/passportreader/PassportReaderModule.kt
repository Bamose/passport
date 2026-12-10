package expo.modules.passportreader

import android.nfc.NfcAdapter
import android.os.Handler
import android.os.Looper
import expo.modules.kotlin.Promise
import expo.modules.kotlin.functions.Queues
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import org.spongycastle.jce.provider.BouncyCastleProvider
import java.security.Security
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean

class PassportReaderModule : Module() {
  private val executor = Executors.newSingleThreadExecutor()
  private val mainHandler = Handler(Looper.getMainLooper())

  init {
    Security.insertProviderAt(BouncyCastleProvider(), 1)
  }

  override fun definition() = ModuleDefinition {
    Name("PassportReader")

    Events("onProgress")

    Function("isNfcAvailable") {
      NfcAdapter.getDefaultAdapter(appContext.reactContext) != null
    }

    Function("isNfcEnabled") {
      NfcAdapter.getDefaultAdapter(appContext.reactContext)?.isEnabled == true
    }

    AsyncFunction("readPassport") { options: ReadOptions, promise: Promise ->
      readPassport(options, promise)
    }.runOnQueue(Queues.MAIN)

    Function("cancel") {
      val activity = appContext.currentActivity ?: return@Function null
      NfcAdapter.getDefaultAdapter(activity)?.disableReaderMode(activity)
      null
    }
  }

  private fun progress(stage: String) {
    sendEvent("onProgress", mapOf("stage" to stage))
  }

  private fun readPassport(options: ReadOptions, promise: Promise) {
    val activity = appContext.currentActivity
    val adapter = activity?.let { NfcAdapter.getDefaultAdapter(it) }

    if (activity == null || adapter == null) {
      promise.reject("NFC_UNAVAILABLE", "This device has no NFC reader.", null)
      return
    }
    if (!adapter.isEnabled) {
      promise.reject("NFC_DISABLED", "Turn on NFC in Android settings.", null)
      return
    }

    val settled = AtomicBoolean(false)
    val finish: (() -> Unit) -> Unit = { settle ->
      if (settled.compareAndSet(false, true)) {
        mainHandler.post { adapter.disableReaderMode(activity) }
        settle()
      }
    }

    mainHandler.postDelayed({
      finish { promise.reject("TIMEOUT", "No passport chip was detected in time.", null) }
    }, options.timeoutMs.toLong())

    progress("waiting")
    adapter.enableReaderMode(
      activity,
      { tag ->
        executor.execute {
          try {
            val result = readChip(tag, options, ::progress)
            finish { promise.resolve(result) }
          } catch (error: Exception) {
            finish { promise.reject("READ_FAILED", error.message ?: "Chip read failed.", error) }
          }
        }
      },
      NfcAdapter.FLAG_READER_NFC_A or
        NfcAdapter.FLAG_READER_NFC_B or
        NfcAdapter.FLAG_READER_SKIP_NDEF_CHECK,
      null,
    )
  }
}
