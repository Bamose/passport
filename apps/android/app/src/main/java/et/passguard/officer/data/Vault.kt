package et.passguard.officer.data

import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import java.security.KeyPairGenerator
import java.security.KeyStore
import java.security.PrivateKey
import java.security.Signature
import java.security.spec.ECGenParameterSpec
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

object Vault {
    private const val PROVIDER = "AndroidKeyStore"
    private const val SIGN_KEY = "passguard-sign"
    private const val DATA_KEY = "passguard-data"
    private const val IV_BYTES = 12
    private const val TAG_BITS = 128

    private val store = KeyStore.getInstance(PROVIDER).apply { load(null) }
    private val dataKey: SecretKey by lazy { store.getKey(DATA_KEY, null) as SecretKey? ?: newDataKey() }

    @Synchronized
    fun publicKey(): String {
        if (!store.containsAlias(SIGN_KEY)) {
            val spec = KeyGenParameterSpec.Builder(SIGN_KEY, KeyProperties.PURPOSE_SIGN)
                .setAlgorithmParameterSpec(ECGenParameterSpec("secp256r1"))
                .setDigests(KeyProperties.DIGEST_SHA256)
                .build()
            KeyPairGenerator.getInstance(KeyProperties.KEY_ALGORITHM_EC, PROVIDER)
                .apply { initialize(spec) }
                .generateKeyPair()
        }
        return Base64.encodeToString(store.getCertificate(SIGN_KEY).publicKey.encoded, Base64.NO_WRAP)
    }

    @Synchronized
    fun sign(message: String): String {
        val signature = Signature.getInstance("SHA256withECDSA").run {
            initSign(store.getKey(SIGN_KEY, null) as PrivateKey)
            update(message.toByteArray())
            sign()
        }
        return Base64.encodeToString(signature, Base64.NO_WRAP)
    }

    fun seal(plain: ByteArray): ByteArray = Cipher.getInstance("AES/GCM/NoPadding").run {
        init(Cipher.ENCRYPT_MODE, dataKey)
        iv + doFinal(plain)
    }

    fun open(sealed: ByteArray): ByteArray = Cipher.getInstance("AES/GCM/NoPadding").run {
        init(Cipher.DECRYPT_MODE, dataKey, GCMParameterSpec(TAG_BITS, sealed, 0, IV_BYTES))
        doFinal(sealed, IV_BYTES, sealed.size - IV_BYTES)
    }

    private fun newDataKey(): SecretKey = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, PROVIDER).run {
        init(
            KeyGenParameterSpec.Builder(DATA_KEY, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setKeySize(256)
                .build(),
        )
        generateKey()
    }
}
