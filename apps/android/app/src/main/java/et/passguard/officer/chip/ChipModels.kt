package et.passguard.officer.chip

import et.passguard.officer.check.ChipClone
import et.passguard.officer.check.ChipSignature

enum class ReadStage { WAITING, MOVED, CONNECTING, UNLOCKING, READING, VERIFYING }

enum class ReadProblem { NO_NFC, NFC_OFF, TIMEOUT, MOVED, WRONG_KEY, UNREADABLE }

class ChipReadException(val problem: ReadProblem, cause: Throwable? = null) :
    Exception(problem.name, cause)

class Portrait(val bytes: ByteArray, val jpeg2000: Boolean)

class ChipRead(
    val documentNumber: String,
    val issuingState: String,
    val nationality: String,
    val surname: String,
    val givenNames: String,
    val dateOfBirth: String,
    val dateOfExpiry: String,
    val portrait: Portrait?,
    val accessProtocol: String,
    val signature: PassiveAuth,
    val clone: ChipClone,
    val durationMs: Long,
)

fun cloneResult(
    signature: ChipSignature,
    listed: Set<Int>,
    activeAuth: Boolean?,
    chipAuth: Boolean?,
): ChipClone {
    val keysTrusted = signature == ChipSignature.VERIFIED || signature == ChipSignature.SIGNED_UNANCHORED
    return when {
        activeAuth == false -> ChipClone.FAILED
        keysTrusted && (activeAuth == true || chipAuth == true) -> ChipClone.PASSED
        signature != ChipSignature.UNVERIFIABLE && ACTIVE_AUTH_GROUP !in listed && CHIP_AUTH_GROUP !in listed ->
            ChipClone.NOT_SUPPORTED
        else -> ChipClone.NOT_CHECKED
    }
}

const val CHIP_AUTH_GROUP = 14
const val ACTIVE_AUTH_GROUP = 15
