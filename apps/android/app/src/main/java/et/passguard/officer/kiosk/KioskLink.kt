package et.passguard.officer.kiosk

import et.passguard.officer.BuildConfig
import et.passguard.officer.data.Store
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import org.json.JSONObject

class KioskLink(private val store: Store, private val pin: AdminPin) {
    private val enabled = MutableStateFlow(true)
    private val place = MutableStateFlow<Area?>(null)
    private var status: KioskState? = null
    private var location = AreaState(AreaStatus.OFF)
    val area: StateFlow<Area?> = place
    val lockEnabled: StateFlow<Boolean> = enabled

    fun load() {
        enabled.value = store.read(LOCK_ENABLED) != "false"
        place.value = readArea(store.read(AREA)?.let(::JSONObject))
    }

    fun seen(state: KioskState): Boolean {
        val changed = status != state
        status = state
        return changed
    }

    fun located(state: AreaState): Boolean {
        val changed = location.status != state.status
        location = state
        return changed
    }

    fun report(): String? = status?.let { state ->
        JSONObject()
            .put("lockMode", state.mode.name.lowercase())
            .put("deviceOwner", state.deviceOwner)
            .put("escapeCount", state.escapes)
            .put("appliedPinVersion", pin.version)
            .put("pinSource", if (pin.fromConsole) "console" else "phone")
            .put("locationState", location.status.name.lowercase())
            .put("distanceM", location.distanceM ?: JSONObject.NULL)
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
        if (orders.has("area")) {
            val value = readArea(orders.optJSONObject("area"))
            store.write(AREA, value?.let { orders.getJSONObject("area").toString() })
            place.value = value
        }
        return order != null
    }

    companion object {
        const val LOCK_ENABLED = "lockEnabled"
        const val AREA = "area"
    }
}
