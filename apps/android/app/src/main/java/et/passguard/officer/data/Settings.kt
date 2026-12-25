package et.passguard.officer.data

import et.passguard.officer.BuildConfig
import et.passguard.officer.check.MorphMode
import et.passguard.officer.kiosk.AdminPin
import et.passguard.officer.kiosk.KioskLink
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import java.util.UUID

enum class Language { EN, AM }

enum class Appearance { SYSTEM, LIGHT, DARK }

data class Settings(
    val language: Language = Language.EN,
    val appearance: Appearance = Appearance.SYSTEM,
    val morphMode: MorphMode = MorphMode.SILENT,
    val apiUrl: String = BuildConfig.DEFAULT_API_URL,
    val hasApiKey: Boolean = false,
    val signedRequests: Boolean = false,
    val deviceId: String = "",
)

class SettingsStore(private val store: Store) {
    private val state = MutableStateFlow(Settings())
    val current: StateFlow<Settings> = state

    fun load() {
        val deviceId = store.read("deviceId") ?: UUID.randomUUID().toString().also { store.write("deviceId", it) }
        state.value = Settings(
            language = named<Language>("language") ?: Language.EN,
            appearance = named<Appearance>("appearance") ?: Appearance.SYSTEM,
            morphMode = named<MorphMode>("morphMode") ?: MorphMode.SILENT,
            apiUrl = store.read("apiUrl") ?: BuildConfig.DEFAULT_API_URL,
            hasApiKey = store.read("apiKey") != null,
            signedRequests = store.read("signedRequests") == "true",
            deviceId = deviceId,
        )
    }

    fun apiKey(): String? = store.read("apiKey")

    fun setLanguage(value: Language) = save("language", value.name)

    fun setAppearance(value: Appearance) = save("appearance", value.name)

    fun setMorphMode(value: MorphMode) = save("morphMode", value.name)

    fun setServer(url: String, key: String?) {
        val clean = url.trim().trimEnd('/')
        if (clean != state.value.apiUrl) {
            store.write("signedRequests", null)
            store.write("apiKey", null)
            store.write(AdminPin.VERSION, null)
            store.write(KioskLink.LOCK_ENABLED, null)
            store.write(KioskLink.AREA, null)
        }
        store.write("apiUrl", clean)
        key?.trim()?.takeIf { it.isNotEmpty() }?.let {
            store.write("apiKey", it)
            store.write("signedRequests", null)
        }
        load()
    }

    fun setSignedRequests(value: Boolean) {
        store.write("signedRequests", value.toString())
        if (value) {
            store.write("apiKey", null)
        }
        load()
    }

    private fun save(name: String, value: String) {
        store.write(name, value)
        load()
    }

    private inline fun <reified T : Enum<T>> named(key: String): T? =
        store.read(key)?.let { name -> enumValues<T>().firstOrNull { it.name == name } }
}

fun isServerUrl(url: String): Boolean =
    Regex(if (BuildConfig.DEBUG) "https?://[^\\s/]+(/\\S*)?" else "https://[^\\s/]+(/\\S*)?").matches(url.trim())
