package et.passguard.officer.kiosk

import org.json.JSONObject
import kotlin.math.asin
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sin
import kotlin.math.sqrt

const val FIX_LIFE_MS = 5 * 60_000L
private const val EARTH_M = 6_371_000.0
private const val WORST_ACCURACY_M = 200f

data class Area(val lat: Double, val lng: Double, val radiusM: Int)

enum class AreaStatus { OFF, INSIDE, OUTSIDE, SEARCHING, DENIED, DISABLED, FAKE }

data class AreaState(val status: AreaStatus, val distanceM: Int? = null) {
    val blocked: Boolean get() = status != AreaStatus.OFF && status != AreaStatus.INSIDE
}

class Fix(val lat: Double, val lng: Double, val accuracyM: Float, val ageMs: Long, val fake: Boolean)

fun distanceM(area: Area, lat: Double, lng: Double): Double {
    val north = Math.toRadians(lat - area.lat)
    val east = Math.toRadians(lng - area.lng)
    val h = sin(north / 2).pow(2) +
        cos(Math.toRadians(area.lat)) * cos(Math.toRadians(lat)) * sin(east / 2).pow(2)
    return 2 * EARTH_M * asin(sqrt(min(1.0, h)))
}

fun judge(area: Area, fix: Fix): AreaState? {
    if (fix.fake) {
        return AreaState(AreaStatus.FAKE)
    }
    if (fix.ageMs > FIX_LIFE_MS || fix.accuracyM > max(WORST_ACCURACY_M, area.radiusM.toFloat())) {
        return null
    }
    val distance = distanceM(area, fix.lat, fix.lng)
    val inside = distance <= area.radiusM + fix.accuracyM
    return AreaState(if (inside) AreaStatus.INSIDE else AreaStatus.OUTSIDE, distance.toInt())
}

fun readArea(json: JSONObject?): Area? {
    val area = Area(
        lat = json?.optDouble("lat") ?: return null,
        lng = json.optDouble("lng"),
        radiusM = json.optInt("radiusM"),
    )
    val valid = area.lat in -90.0..90.0 && area.lng in -180.0..180.0 && area.radiusM > 0
    return if (valid) area else null
}
