package et.passguard.officer.kiosk

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Build
import android.os.Bundle
import android.os.Looper
import android.os.SystemClock
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Job
import kotlinx.coroutines.awaitCancellation
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.launch

class AreaGuard(private val context: Context, private val area: StateFlow<Area?>) {
    private val locations = context.getSystemService(LocationManager::class.java)
    private val checks = MutableStateFlow(0)
    private val state = MutableStateFlow(first())
    val current: StateFlow<AreaState> = state

    private fun first() = AreaState(if (area.value == null) AreaStatus.OFF else AreaStatus.SEARCHING)

    fun recheck() {
        checks.value++
    }

    suspend fun watch() = combine(area, checks) { place, _ -> place }.collectLatest { place ->
        when {
            place == null -> state.value = AreaState(AreaStatus.OFF)
            !allowed() -> state.value = AreaState(AreaStatus.DENIED)
            else -> coroutineScope { listen(this, place) }
        }
    }

    private fun allowed() = context.checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) ==
        PackageManager.PERMISSION_GRANTED

    @SuppressLint("MissingPermission")
    private suspend fun listen(scope: CoroutineScope, place: Area) {
        val watcher = Watcher(scope, place)
        val providers = PROVIDERS.filter { it in locations.allProviders }
        watcher.startOver()
        providers.mapNotNull(locations::getLastKnownLocation).maxByOrNull { it.elapsedRealtimeNanos }?.let(watcher::onLocationChanged)
        try {
            providers.forEach { locations.requestLocationUpdates(it, EVERY_MS, 0f, watcher, Looper.getMainLooper()) }
            awaitCancellation()
        } finally {
            locations.removeUpdates(watcher)
        }
    }

    private inner class Watcher(private val scope: CoroutineScope, private val place: Area) : LocationListener {
        private var expiry: Job? = null

        fun startOver() {
            expiry?.cancel()
            state.value = AreaState(if (locations.isLocationEnabled) AreaStatus.SEARCHING else AreaStatus.DISABLED)
        }

        override fun onLocationChanged(location: Location) {
            if (!locations.isLocationEnabled) {
                return startOver()
            }
            val fix = location.toFix()
            state.value = judge(place, fix) ?: return
            expiry?.cancel()
            expiry = scope.launch {
                delay(FIX_LIFE_MS - fix.ageMs.coerceIn(0, FIX_LIFE_MS))
                startOver()
            }
        }

        override fun onProviderEnabled(provider: String) = startOver()

        override fun onProviderDisabled(provider: String) {
            if (!locations.isLocationEnabled) startOver()
        }

        @Deprecated("Required on Android 10")
        override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) = Unit
    }

    companion object {
        private const val EVERY_MS = 15_000L
        private val PROVIDERS = listOf("fused", LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER)
    }
}

private fun Location.toFix() = Fix(
    lat = latitude,
    lng = longitude,
    accuracyM = if (hasAccuracy()) accuracy else Float.MAX_VALUE,
    ageMs = (SystemClock.elapsedRealtimeNanos() - elapsedRealtimeNanos) / 1_000_000,
    fake = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) isMock else mocked(),
)

@Suppress("DEPRECATION")
private fun Location.mocked() = isFromMockProvider
