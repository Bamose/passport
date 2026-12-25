package et.passguard.officer.net

import et.passguard.officer.data.SettingsStore
import et.passguard.officer.data.Vault
import et.passguard.officer.data.sha256
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

class ApiException(val status: Int, message: String) : Exception(message) {
    val transient: Boolean get() = status >= 500 || status == 408 || status == 429 || status == 401
}

private class Reply(val status: Int, val json: JSONObject?)

class Api(private val settings: SettingsStore) {
    @Volatile
    private var clockOffsetMs = 0L

    fun enrol(): Boolean {
        val body = JSONObject()
            .put("deviceId", settings.current.value.deviceId)
            .put("publicKey", Vault.publicKey())
        val device = expect(send("/api/devices", body.toString(), signed = false))
        if (device.optString("status") != "active") {
            throw ApiException(403, "This device is not active on the server.")
        }
        return device.optBoolean("signedRequests")
    }

    fun submit(record: String, clientId: String) {
        val reply = sendTimed("/api/checks", record, settings.current.value.signedRequests)
        check(expect(reply).optString("clientId") == clientId) { "The server confirmed a different record." }
    }

    fun reportKiosk(report: String): JSONObject = expect(sendTimed("/api/kiosks/report", report, signed = true))

    private fun sendTimed(path: String, body: String, signed: Boolean): Reply {
        val reply = send(path, body, signed)
        val serverTime = reply.json?.optLong("serverTime") ?: 0
        if (signed && reply.status == 401 && serverTime > 0) {
            clockOffsetMs = serverTime - System.currentTimeMillis()
            return send(path, body, signed = true)
        }
        return reply
    }

    private fun expect(reply: Reply): JSONObject {
        if (reply.status !in 200..299 || reply.json == null) {
            val message = reply.json?.optString("error").orEmpty().ifEmpty { "Server answered ${reply.status}" }
            throw ApiException(if (reply.status in 200..299) 502 else reply.status, message)
        }
        return reply.json
    }

    private fun send(path: String, body: String, signed: Boolean): Reply {
        val bytes = body.toByteArray()
        val connection = URL(settings.current.value.apiUrl + path).openConnection() as HttpURLConnection
        try {
            connection.requestMethod = "POST"
            connection.connectTimeout = CONNECT_TIMEOUT_MS
            connection.readTimeout = READ_TIMEOUT_MS
            connection.instanceFollowRedirects = false
            connection.doOutput = true
            connection.setRequestProperty("Content-Type", "application/json")
            connection.setRequestProperty("Accept", "application/json")
            if (signed) {
                sign(connection, path, bytes)
            } else {
                settings.apiKey()?.let { connection.setRequestProperty("x-api-key", it) }
            }
            connection.setFixedLengthStreamingMode(bytes.size)
            connection.outputStream.use { it.write(bytes) }
            val status = connection.responseCode
            val stream = if (status in 200..299) connection.inputStream else connection.errorStream
            val text = stream?.use { it.readBytes().decodeToString() }.orEmpty()
            return Reply(status, runCatching { JSONObject(text) }.getOrNull())
        } finally {
            connection.disconnect()
        }
    }

    private fun sign(connection: HttpURLConnection, path: String, bytes: ByteArray) {
        val time = (System.currentTimeMillis() + clockOffsetMs).toString()
        connection.setRequestProperty("x-device-id", settings.current.value.deviceId)
        connection.setRequestProperty("x-device-time", time)
        connection.setRequestProperty("x-device-signature", Vault.sign("POST\n$path\n$time\n${sha256(bytes)}"))
    }

    companion object {
        private const val CONNECT_TIMEOUT_MS = 10_000
        private const val READ_TIMEOUT_MS = 60_000
    }
}
