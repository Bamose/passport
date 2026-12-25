package et.passguard.officer

import et.passguard.officer.check.ChipClone
import et.passguard.officer.check.ChipSignature
import et.passguard.officer.chip.bouncyCastle
import et.passguard.officer.chip.cloneResult
import et.passguard.officer.chip.verifyActiveAuth
import org.bouncycastle.crypto.digests.SHA1Digest
import org.bouncycastle.crypto.digests.SHA256Digest
import org.bouncycastle.crypto.engines.RSAEngine
import org.bouncycastle.crypto.params.RSAKeyParameters
import org.bouncycastle.crypto.signers.ISO9796d2Signer
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test
import java.security.Signature
import java.security.interfaces.RSAPrivateKey

private const val ECDSA_SHA256 = "0.4.0.127.0.7.1.1.4.1.3"

class ActiveAuthTest {
    private val challenge = ByteArray(8) { it.toByte() }
    private val other = ByteArray(8) { 9 }

    @Test
    fun `an RSA chip proves its key for both trailer kinds`() {
        val keys = rsaKeys()
        val private = keys.private as RSAPrivateKey
        listOf(SHA1Digest() to true, SHA256Digest() to false).forEach { (digest, implicit) ->
            val signer = ISO9796d2Signer(RSAEngine(), digest, implicit)
            signer.init(true, RSAKeyParameters(true, private.modulus, private.privateExponent))
            val nonce = ByteArray(256 - digest.digestSize - if (implicit) 2 else 3) { (it * 7).toByte() }
            signer.update(nonce, 0, nonce.size)
            signer.update(challenge, 0, challenge.size)
            val response = signer.generateSignature()
            assertEquals(true, verifyActiveAuth(keys.public, challenge, response, null))
            assertEquals(false, verifyActiveAuth(keys.public, other, response, null))
            assertEquals(false, verifyActiveAuth(rsaKeys().public, challenge, response, null))
        }
    }

    @Test
    fun `an EC chip proves its key`() {
        val keys = ecKeys("brainpoolP256r1")
        val response = Signature.getInstance("SHA256withPLAIN-ECDSA", bouncyCastle).run {
            initSign(keys.private)
            update(challenge)
            sign()
        }
        assertEquals(true, verifyActiveAuth(keys.public, challenge, response, ECDSA_SHA256))
        assertEquals(true, verifyActiveAuth(keys.public, challenge, response, null))
        assertEquals(false, verifyActiveAuth(keys.public, other, response, ECDSA_SHA256))
        assertNull(verifyActiveAuth(keys.public, other, response, null))
    }

    @Test
    fun `a clone check only passes on keys covered by a valid signature`() {
        val listed = setOf(1, 2, 14, 15)
        val signed = ChipSignature.SIGNED_UNANCHORED
        assertEquals(ChipClone.PASSED, cloneResult(signed, listed, true, null))
        assertEquals(ChipClone.PASSED, cloneResult(signed, listed, null, true))
        assertEquals(ChipClone.FAILED, cloneResult(signed, listed, false, true))
        assertEquals(ChipClone.NOT_CHECKED, cloneResult(ChipSignature.UNVERIFIABLE, listed, true, true))
        assertEquals(ChipClone.NOT_CHECKED, cloneResult(ChipSignature.FAILED, listed, true, true))
    }

    @Test
    fun `a listed but unreadable clone key is not reported as unsupported`() {
        val signed = ChipSignature.SIGNED_UNANCHORED
        assertEquals(ChipClone.NOT_CHECKED, cloneResult(signed, setOf(1, 2, 15), null, null))
        assertEquals(ChipClone.NOT_SUPPORTED, cloneResult(signed, setOf(1, 2), null, null))
    }
}
