package et.passguard.officer

import et.passguard.officer.check.ChipSignature
import et.passguard.officer.chip.passiveAuthentication
import org.bouncycastle.asn1.ASN1ObjectIdentifier
import org.junit.Assert.assertEquals
import org.junit.Test
import java.security.spec.MGF1ParameterSpec
import java.security.spec.PSSParameterSpec

private val GROUPS = mapOf(1 to "mrz".toByteArray(), 2 to "portrait".toByteArray())

class PassiveAuthTest {
    private val issuer = Issuer()
    private val rsa = rsaKeys()
    private val rsaCertificate = issuer.issue("CN=Test DS,C=UT", rsa)

    private fun status(sod: ByteArray, groups: Map<Int, ByteArray> = GROUPS, trusted: Boolean = true) =
        passiveAuthentication(sod, groups, if (trusted) listOf(issuer.certificate) else emptyList()).status

    private fun rsaSod(signature: String = "SHA256withRSA") = makeSod(GROUPS, rsa, rsaCertificate, signature)

    private fun pss(name: String, spec: MGF1ParameterSpec, salt: Int) =
        PSSParameterSpec(name, "MGF1", spec, salt, 1)

    @Test
    fun `RSA PKCS1 chains to its issuer`() =
        assertEquals(ChipSignature.VERIFIED, status(rsaSod()))

    @Test
    fun `an empty trust store is never verified`() =
        assertEquals(ChipSignature.SIGNED_UNANCHORED, status(rsaSod(), trusted = false))

    @Test
    fun `another issuer with the same name is not trusted`() {
        val result = passiveAuthentication(rsaSod(), GROUPS, listOf(Issuer().certificate))
        assertEquals(ChipSignature.SIGNED_UNANCHORED, result.status)
    }

    @Test
    fun `RSA PSS uses the parameters in the security object`() {
        val cases = listOf(
            "SHA256withRSAandMGF1" to pss("SHA-256", MGF1ParameterSpec.SHA256, 32),
            "SHA384withRSAandMGF1" to pss("SHA-384", MGF1ParameterSpec.SHA384, 48),
            "SHA512withRSAandMGF1" to pss("SHA-512", MGF1ParameterSpec.SHA512, 64),
            "SHA512withRSAandMGF1" to pss("SHA-512", MGF1ParameterSpec.SHA512, 20),
        )
        cases.forEach { (name, parameters) ->
            val sod = makeSod(GROUPS, rsa, rsaCertificate, name, SHA512_OID, parameters)
            assertEquals("$name ${parameters.saltLength}", ChipSignature.VERIFIED, status(sod))
        }
    }

    @Test
    fun `ECDSA on NIST and brainpool curves verifies`() {
        listOf("secp256r1", "brainpoolP256r1", "brainpoolP384r1").forEach { curve ->
            val keys = ecKeys(curve)
            val sod = makeSod(GROUPS, keys, issuer.issue("CN=EC DS,C=UT", keys), "SHA256withECDSA")
            assertEquals(curve, ChipSignature.VERIFIED, status(sod))
        }
    }

    @Test
    fun `a changed or missing data group fails`() {
        assertEquals(ChipSignature.FAILED, status(rsaSod(), GROUPS + (2 to "swapped".toByteArray())))
        assertEquals(ChipSignature.FAILED, status(rsaSod(), GROUPS + (3 to "extra".toByteArray())))
    }

    @Test
    fun `a signature by another key fails`() {
        val sod = makeSod(GROUPS, rsaKeys(), rsaCertificate, "SHA256withRSA")
        assertEquals(ChipSignature.FAILED, status(sod))
    }

    @Test
    fun `changed signed content fails`() {
        val sod = rsaSod()
        val hash = java.security.MessageDigest.getInstance("SHA-256").digest(GROUPS.getValue(1))
        val at = (0..sod.size - hash.size).first { start -> hash.indices.all { sod[start + it] == hash[it] } }
        val forged = java.security.MessageDigest.getInstance("SHA-256").digest("forged".toByteArray())
        forged.copyInto(sod, at)
        assertEquals(ChipSignature.FAILED, status(sod, GROUPS + (1 to "forged".toByteArray())))
    }

    @Test
    fun `an unknown signature algorithm could not be checked, it did not fail`() {
        val sod = rsaSod()
        val known = ASN1ObjectIdentifier("1.2.840.113549.1.1.1").encoded
        val at = (0..sod.size - known.size).last { start -> known.indices.all { sod[start + it] == known[it] } }
        sod[at + known.size - 1] = 0x7E
        assertEquals(ChipSignature.UNVERIFIABLE, status(sod))
    }

    @Test
    fun `a missing signer certificate or unreadable object could not be checked`() {
        val bare = makeSod(GROUPS, rsa, rsaCertificate, "SHA256withRSA", embedCertificate = false)
        assertEquals(ChipSignature.UNVERIFIABLE, status(bare))
        assertEquals(ChipSignature.UNVERIFIABLE, status(byteArrayOf(1, 2, 3)))
    }
}
