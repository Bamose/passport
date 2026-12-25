package et.passguard.officer.kiosk

import et.passguard.officer.BuildConfig
import et.passguard.officer.data.Store
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import org.json.JSONObject

class KioskLink(private val store: Store, private val pin: AdminPin) {
    private val enabled = MutableStateFlow(true)
    private var status: KioskState? = null
    val lockEnabled: StateFlow<Boolean> = enabled

    fun load() {
        enabled.value = store.read(LOCK_ENABLED) != "false"
    }

    fun seen(state: KioskState): Boolean {
        val changed = status != state
        status = state
        return changed
    }

    fun report(): String? = status?.let { state ->
        JSONObject()
            .put("lockMode", state.mode.name.lowercase())
            .put("deviceOwner", state.deviceOwner)
            .put("escapeCount", state.escapes)
            .put("appliedPinVersion", pin.version)
            .put("pinSource", if (pin.fromConsole) "console" else "phone")
            .put("appVersion", BuildConfig.VERSION_NAME)
            .toString()
    }

    fun apply(orders: JSONObject): Boolean {
        val order = pinOrder(orders)
        order?.let { pin.install(it) }
        if (orders.has("lockEnabled")) {
            val value = orders.getBoolean("lockEnabled")
            store.write(LOCK_ENABLED, value.toString())
            enabled.value = value
        }
        return order != null
    }

    companion object {
        const val LOCK_ENABLED = "lockEnabled"
    }
}
