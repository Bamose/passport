package et.passguard.officer.chip

import org.bouncycastle.crypto.Digest
import org.bouncycastle.crypto.digests.SHA1Digest
import org.bouncycastle.crypto.digests.SHA224Digest
import org.bouncycastle.crypto.digests.SHA256Digest
import org.bouncycastle.crypto.digests.SHA384Digest
import org.bouncycastle.crypto.digests.SHA512Digest
import org.bouncycastle.crypto.engines.RSAEngine
import org.bouncycastle.crypto.params.RSAKeyParameters
import org.bouncycastle.crypto.signers.ISO9796d2Signer
import java.math.BigInteger
import java.security.PublicKey
import java.security.Signature
import java.security.interfaces.ECPublicKey
import java.security.interfaces.RSAPublicKey

const val AA_CHALLENGE_BYTES = 8

private const val IMPLICIT_TRAILER = 0xBC
private const val EXPLICIT_TRAILER = 0xCC

private val EC_ALGORITHMS = mapOf(
    "0.4.0.127.0.7.1.1.4.1.1" to "SHA1withPLAIN-ECDSA",
    "0.4.0.127.0.7.1.1.4.1.2" to "SHA224withPLAIN-ECDSA",
    "0.4.0.127.0.7.1.1.4.1.3" to "SHA256withPLAIN-ECDSA",
    "0.4.0.127.0.7.1.1.4.1.4" to "SHA384withPLAIN-ECDSA",
    "0.4.0.127.0.7.1.1.4.1.5" to "SHA512withPLAIN-ECDSA",
)

fun verifyActiveAuth(
    key: PublicKey,
    challenge: ByteArray,
    response: ByteArray,
    ecAlgorithmOid: String?,
): Boolean? = when (key) {
    is RSAPublicKey -> verifyRsa(key, challenge, response)
    is ECPublicKey -> verifyEc(key, challenge, response, ecAlgorithmOid)
    else -> null
}

private fun verifyRsa(key: RSAPublicKey, challenge: ByteArray, response: ByteArray): Boolean? {
    val parameters = RSAKeyParameters(false, key.modulus, key.publicExponent)
    val trailer = readTrailer(key, response) ?: return false
    val digest = trailer.digest ?: return null
    return runCatching {
        val signer = ISO9796d2Signer(RSAEngine(), digest, trailer.implicit)
        signer.init(false, parameters)
        signer.updateWithRecoveredMessage(response)
        signer.update(challenge, 0, challenge.size)
        signer.verifySignature(response)
    }.getOrDefault(false)
}

private class Trailer(val digest: Digest?, val implicit: Boolean)

private fun readTrailer(key: RSAPublicKey, response: ByteArray): Trailer? {
    val signature = BigInteger(1, response)
    if (signature >= key.modulus) {
        return null
    }
    val opened = signature.modPow(key.publicExponent, key.modulus)
    val block = if (opened.toInt() and 0xF == 0xC) opened else key.modulus - opened
    val last = block.toInt() and 0xFF
    val before = (block.toInt() shr 8) and 0xFF
    return when (last) {
        IMPLICIT_TRAILER -> Trailer(SHA1Digest(), implicit = true)
        EXPLICIT_TRAILER -> Trailer(digestFor(before), implicit = false)
        else -> null
    }
}

private fun digestFor(identifier: Int): Digest? = when (identifier) {
    0x33 -> SHA1Digest()
    0x34 -> SHA256Digest()
    0x35 -> SHA512Digest()
    0x36 -> SHA384Digest()
    0x38 -> SHA224Digest()
    else -> null
}

private fun verifyEc(
    key: ECPublicKey,
    challenge: ByteArray,
    response: ByteArray,
    oid: String?,
): Boolean? {
    val declared = EC_ALGORITHMS[oid]
    if (declared != null) {
        return ecMatches(declared, key, challenge, response)
    }
    return if (EC_ALGORITHMS.values.any { ecMatches(it, key, challenge, response) }) true else null
}

private fun ecMatches(algorithm: String, key: ECPublicKey, challenge: ByteArray, response: ByteArray) =
    runCatching {
        Signature.getInstance(algorithm, bouncyCastle).run {
            initVerify(key)
            update(challenge)
            verify(response)
        }
    }.getOrDefault(false)
