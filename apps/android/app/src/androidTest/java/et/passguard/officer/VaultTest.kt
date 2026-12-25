package et.passguard.officer

import android.util.Base64
import androidx.test.ext.junit.runners.AndroidJUnit4
import et.passguard.officer.data.Vault
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertThrows
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import java.security.KeyFactory
import java.security.Signature
import java.security.spec.X509EncodedKeySpec

@RunWith(AndroidJUnit4::class)
class VaultTest {
    @Test
    fun sealedDataOpensAndTamperedDataDoesNot() {
        val plain = "record".toByteArray()
        val sealed = Vault.seal(plain)
        assertArrayEquals(plain, Vault.open(sealed))
        sealed[sealed.lastIndex] = (sealed.last() + 1).toByte()
        assertThrows(Exception::class.java) { Vault.open(sealed) }
    }

    @Test
    fun signaturesCheckAgainstThePublicKey() {
        val spki = Base64.decode(Vault.publicKey(), Base64.NO_WRAP)
        val key = KeyFactory.getInstance("EC").generatePublic(X509EncodedKeySpec(spki))
        val signature = Base64.decode(Vault.sign("hello"), Base64.NO_WRAP)
        fun matches(message: String) = Signature.getInstance("SHA256withECDSA").run {
            initVerify(key)
            update(message.toByteArray())
            verify(signature)
        }
        assertTrue(matches("hello"))
        assertFalse(matches("other"))
    }
}
