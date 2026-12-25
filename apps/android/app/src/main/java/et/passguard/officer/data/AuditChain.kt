package et.passguard.officer.data

import org.json.JSONObject
import java.security.MessageDigest

fun sha256(value: String): String = sha256(value.toByteArray())

fun sha256(value: ByteArray): String =
    MessageDigest.getInstance("SHA-256").digest(value).joinToString("") { "%02x".format(it) }

private const val NO_HASH = "null"

fun sealRecord(fields: JSONObject, previousHash: String?): String {
    val payload = fields.toString()
    val hash = sha256("${previousHash ?: NO_HASH}\n$payload")
    return JSONObject()
        .put("payload", payload)
        .put("prevHash", previousHash ?: JSONObject.NULL)
        .put("hash", hash)
        .toString()
}

fun recordHash(body: String): String = JSONObject(body).getString("hash")

fun recordFields(body: String): JSONObject = JSONObject(JSONObject(body).getString("payload"))

fun uploadBody(body: String): String {
    val stored = JSONObject(body)
    return JSONObject(stored.getString("payload"))
        .put("prevHash", stored.opt("prevHash") ?: JSONObject.NULL)
        .put("hash", stored.getString("hash"))
        .toString()
}

fun firstBrokenRecord(bodies: List<String>): Int? {
    var previous: String? = null
    bodies.forEachIndexed { index, body ->
        val stored = runCatching { JSONObject(body) }.getOrNull() ?: return index
        val linked = if (stored.isNull("prevHash")) null else stored.getString("prevHash")
        val expected = sha256("${linked ?: NO_HASH}\n${stored.optString("payload")}")
        if (expected != stored.optString("hash") || (index > 0 && linked != previous)) {
            return index
        }
        previous = stored.getString("hash")
    }
    return null
}
