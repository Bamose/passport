package et.passguard.officer.check

import android.graphics.Bitmap
import et.passguard.officer.camera.LiveCapture
import et.passguard.officer.chip.ChipRead
import et.passguard.officer.data.sha256
import et.passguard.officer.face.ENGINE_VERSION
import et.passguard.officer.mrz.MrzKey
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.util.UUID

data class CheckSession(
    val startedAt: Long = 0,
    val key: MrzKey? = null,
    val page: Bitmap? = null,
    val chip: ChipRead? = null,
    val chipPhoto: Bitmap? = null,
    val live: LiveCapture? = null,
) {
    val signature: ChipSignature get() = chip?.signature?.status ?: ChipSignature.NOT_READ
    val clone: ChipClone get() = chip?.clone ?: ChipClone.NOT_CHECKED
}

data class CheckResult(
    val scores: FaceScores,
    val evaluation: Evaluation,
    val morphMode: MorphMode,
    val durationMs: Long,
)

private const val STATE_LENGTH = 3

fun checkRecord(
    session: CheckSession,
    result: CheckResult,
    deviceId: String,
    decision: Decision,
    override: OverrideReason?,
): JSONObject {
    val key = requireNotNull(session.key)
    val evaluation = result.evaluation
    val state = session.chip?.issuingState?.ifEmpty { null } ?: key.issuingState
    return JSONObject()
        .put("clientId", UUID.randomUUID().toString())
        .put("deviceId", deviceId)
        .put("startedAt", Instant.ofEpochMilli(session.startedAt).toString())
        .put("capturedAt", Instant.ofEpochMilli(System.currentTimeMillis()).toString())
        .put("documentRef", sha256("${key.issuingState}:${key.documentNumber}"))
        .put("issuingState", state.take(STATE_LENGTH).padEnd(STATE_LENGTH, '<'))
        .put("trustAnchor", evaluation.trustAnchor.wire)
        .put("signature", session.signature.wire)
        .put("clone", session.clone.wire)
        .put("scores", scoresJson(result.scores))
        .put("lights", JSONObject().apply { evaluation.lights.forEach { (name, light) -> put(name.wire, light.wire) } })
        .put("reasonCodes", JSONArray(evaluation.reasons.map { it.name }))
        .put("morphMode", result.morphMode.wire)
        .put("verdict", evaluation.verdict.wire)
        .put("decision", decision.wire)
        .put("overrideReasonCode", override?.name ?: JSONObject.NULL)
        .put("durationMs", result.durationMs)
        .put("engineVersion", ENGINE_VERSION)
}

private fun scoresJson(scores: FaceScores): JSONObject = JSONObject()
    .put("printedVsChip", scores.printedVsChip ?: JSONObject.NULL)
    .put("chipVsLive", scores.chipVsLive ?: JSONObject.NULL)
    .put("printedVsLive", scores.printedVsLive ?: JSONObject.NULL)
    .put("liveness", scores.liveness ?: JSONObject.NULL)
    .put("morphDifferential", scores.morphDifferential ?: JSONObject.NULL)
    .put("morphSingle", scores.morphSingle ?: JSONObject.NULL)
