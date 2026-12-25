package et.passguard.officer.data

import et.passguard.officer.check.Decision
import et.passguard.officer.check.Verdict
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.time.Instant

data class AuditEntry(
    val seq: Long,
    val clientId: String,
    val at: Instant,
    val issuingState: String,
    val verdict: Verdict,
    val decision: Decision,
    val overridden: Boolean,
    val durationMs: Long,
    val hash: String,
    val synced: Boolean,
    val rejected: Boolean,
    internal val body: String,
)

class AuditFullException : Exception("The pending record queue is full.")

class AuditLog(private val store: Store) {
    private val lock = Mutex()
    private val state = MutableStateFlow<List<AuditEntry>>(emptyList())
    val entries: StateFlow<List<AuditEntry>> = state

    suspend fun load() = change { store.records().map(::toEntry) }

    suspend fun append(fields: JSONObject) = change { current ->
        if (current.count { !it.synced } >= MAX_PENDING) {
            throw AuditFullException()
        }
        check(firstBrokenRecord(current.map { it.body }) == null) { "The local record chain is broken." }
        val body = sealRecord(fields, current.lastOrNull()?.hash)
        val added = toEntry(StoredRecord(store.addRecord(body), body, synced = false, rejected = false))
        prune(current + added)
    }

    suspend fun mark(seq: Long, synced: Boolean, rejected: Boolean) = change { current ->
        store.mark(seq, synced, rejected)
        current.map { if (it.seq == seq) it.copy(synced = synced, rejected = rejected) else it }
    }

    private fun prune(entries: List<AuditEntry>): List<AuditEntry> {
        val removable = entries.takeWhile { it.synced }.take((entries.size - MAX_LOCAL).coerceAtLeast(0))
        if (removable.isNotEmpty()) {
            store.dropThrough(removable.last().seq)
        }
        return entries.drop(removable.size)
    }

    suspend fun brokenRecord(): Int? = withContext(Dispatchers.Default) {
        firstBrokenRecord(state.value.map { it.body })
    }

    private suspend fun change(block: (List<AuditEntry>) -> List<AuditEntry>) = lock.withLock {
        withContext(Dispatchers.IO) { state.value = block(state.value) }
    }

    private fun toEntry(record: StoredRecord): AuditEntry {
        val fields = recordFields(record.body)
        return AuditEntry(
            seq = record.seq,
            clientId = fields.getString("clientId"),
            at = Instant.parse(fields.getString("capturedAt")),
            issuingState = fields.getString("issuingState"),
            verdict = Verdict.entries.first { it.wire == fields.getString("verdict") },
            decision = Decision.entries.first { it.wire == fields.getString("decision") },
            overridden = !fields.isNull("overrideReasonCode"),
            durationMs = fields.getLong("durationMs"),
            hash = recordHash(record.body),
            synced = record.synced,
            rejected = record.rejected,
            body = record.body,
        )
    }

    companion object {
        const val MAX_PENDING = 1_000
        const val MAX_LOCAL = 2_000
    }
}
