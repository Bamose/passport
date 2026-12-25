package et.passguard.officer.kiosk

import java.security.MessageDigest
import java.security.SecureRandom
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.PBEKeySpec

const val PIN_LENGTH = 6
const val PIN_ITERATIONS = 210_000
private const val SALT_BYTES = 16
private const val HASH_BITS = 256

class PinHash(val salt: ByteArray, val iterations: Int, val hash: ByteArray) {
    fun matches(pin: String): Boolean = MessageDigest.isEqual(hash, derive(pin, salt, iterations))

    companion object {
        fun create(pin: String, iterations: Int = PIN_ITERATIONS): PinHash {
            require(pinProblem(pin) == null)
            val salt = ByteArray(SALT_BYTES).also(SecureRandom()::nextBytes)
            return PinHash(salt, iterations, derive(pin, salt, iterations))
        }

        private fun derive(pin: String, salt: ByteArray, iterations: Int): ByteArray {
            val spec = PBEKeySpec(pin.toCharArray(), salt, iterations, HASH_BITS)
            return try {
                SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).encoded
            } finally {
                spec.clearPassword()
            }
        }
    }
}

enum class PinProblem { LENGTH, TOO_SIMPLE }

fun pinProblem(pin: String): PinProblem? {
    if (pin.length != PIN_LENGTH || pin.any { it !in '0'..'9' }) {
        return PinProblem.LENGTH
    }
    val steps = pin.zipWithNext { a, b -> b - a }.toSet()
    return if (steps.size == 1 && steps.first() in -1..1) PinProblem.TOO_SIMPLE else null
}
