package et.passguard.officer.kiosk

import org.json.JSONObject
import java.util.Base64

private const val MAX_ITERATIONS = 2_000_000

class PinOrder(val version: Int, val pin: PinHash)

fun pinOrder(orders: JSONObject): PinOrder? {
    val order = orders.optJSONObject("pin") ?: return null
    val pin = runCatching {
        PinHash(
            salt = Base64.getDecoder().decode(order.getString("salt")),
            iterations = order.getInt("iterations"),
            hash = Base64.getDecoder().decode(order.getString("hash")),
        )
    }.getOrNull() ?: return null
    val version = order.optInt("version")
    val strong = pin.salt.size >= SALT_BYTES && pin.hash.size == HASH_BITS / 8 &&
        pin.iterations in PIN_ITERATIONS..MAX_ITERATIONS
    return if (version > 0 && strong) PinOrder(version, pin) else null
}
