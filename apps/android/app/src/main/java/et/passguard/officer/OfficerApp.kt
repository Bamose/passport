package et.passguard.officer

import android.app.Application
import et.passguard.officer.chip.bouncyCastle
import et.passguard.officer.chip.loadTrustStore
import et.passguard.officer.data.AuditLog
import et.passguard.officer.data.SettingsStore
import et.passguard.officer.data.Store
import et.passguard.officer.face.FaceEngine
import et.passguard.officer.kiosk.AdminPin
import et.passguard.officer.kiosk.AreaGuard
import et.passguard.officer.kiosk.KioskLink
import et.passguard.officer.net.Api
import et.passguard.officer.net.Sync
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.launch
import java.security.Security
import java.util.logging.Level
import java.util.logging.Logger

class OfficerApp : Application() {
    val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    val store by lazy { Store(this) }
    val settings by lazy { SettingsStore(store) }
    val pin by lazy { AdminPin(this, store) }
    val log by lazy { AuditLog(store) }
    val sync by lazy { Sync(scope, log, settings, Api(settings), kioskLink) }
    val kioskLink by lazy { KioskLink(store, pin) }
    val areaGuard by lazy { AreaGuard(this, kioskLink.area) }
    val faces by lazy { FaceEngine(this) }
    val anchors by lazy { loadTrustStore(this) }
    private val quiet = listOf("org.jmrtd", "net.sf.scuba").map(Logger::getLogger)

    val storageBroken = MutableStateFlow(false)

    override fun onCreate() {
        super.onCreate()
        quiet.forEach { it.level = Level.OFF }
        Security.removeProvider(bouncyCastle.name)
        Security.insertProviderAt(bouncyCastle, 1)
        storageBroken.value = runCatching {
            settings.load()
            kioskLink.load()
        }.isFailure
        if (storageBroken.value) {
            return
        }
        scope.launch {
            if (runCatching { log.load() }.isFailure) {
                storageBroken.value = true
                return@launch
            }
            sync.start(this@OfficerApp)
            sync.request()
        }
    }
}
