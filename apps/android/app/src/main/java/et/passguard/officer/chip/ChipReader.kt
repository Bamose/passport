package et.passguard.officer.chip

import android.nfc.Tag
import android.nfc.TagLostException
import android.nfc.tech.IsoDep
import et.passguard.officer.mrz.MrzKey
import net.sf.scuba.smartcards.CardService
import org.jmrtd.BACKey
import org.jmrtd.PassportService
import org.jmrtd.lds.ActiveAuthenticationInfo
import org.jmrtd.lds.CardAccessFile
import org.jmrtd.lds.PACEInfo
import org.jmrtd.lds.icao.DG14File
import org.jmrtd.lds.icao.DG15File
import org.jmrtd.lds.icao.DG1File
import java.security.SecureRandom
import java.security.cert.X509Certificate

private const val TRANSCEIVE_TIMEOUT_MS = 10_000

fun readChip(
    tag: Tag,
    key: MrzKey,
    anchors: List<X509Certificate>,
    onStage: (ReadStage) -> Unit,
): ChipRead {
    val isoDep = IsoDep.get(tag) ?: throw ChipReadException(ReadProblem.UNREADABLE)
    return try {
        ChipReader(isoDep, key, anchors, onStage).read()
    } catch (error: ChipReadException) {
        throw error
    } catch (error: Exception) {
        throw ChipReadException(if (wasLost(error, isoDep)) ReadProblem.MOVED else ReadProblem.UNREADABLE, error)
    } finally {
        runCatching { isoDep.close() }
    }
}

private fun wasLost(error: Throwable, isoDep: IsoDep) =
    !isoDep.isConnected || generateSequence(error) { it.cause }.any { it is TagLostException }

private class ChipReader(
    private val isoDep: IsoDep,
    key: MrzKey,
    private val anchors: List<X509Certificate>,
    private val onStage: (ReadStage) -> Unit,
) {
    private val bacKey = BACKey(key.documentNumber, key.dateOfBirth, key.dateOfExpiry)
    private val startedAt = System.currentTimeMillis()

    fun read(): ChipRead {
        onStage(ReadStage.CONNECTING)
        val service = open()
        onStage(ReadStage.UNLOCKING)
        val protocol = unlock(service)
        onStage(ReadStage.READING)
        val dg1 = service.file(PassportService.EF_DG1)
        val dg2 = service.file(PassportService.EF_DG2)
        val sod = service.file(PassportService.EF_SOD)
        val dg14 = service.optionalFile(PassportService.EF_DG14)
        val dg15 = service.optionalFile(PassportService.EF_DG15)
        onStage(ReadStage.VERIFYING)
        val listed = passiveAuthentication(sod, emptyMap(), emptyList()).listedGroups
        val groups = buildMap {
            put(1, dg1)
            put(2, dg2)
            dg14?.takeIf { CHIP_AUTH_GROUP in listed }?.let { put(CHIP_AUTH_GROUP, it) }
            dg15?.takeIf { ACTIVE_AUTH_GROUP in listed }?.let { put(ACTIVE_AUTH_GROUP, it) }
        }
        val signature = passiveAuthentication(sod, groups, anchors)
        val security = groups[CHIP_AUTH_GROUP]?.let { runCatching { DG14File(it.inputStream()) }.getOrNull() }
        val active = groups[ACTIVE_AUTH_GROUP]?.let { activeAuth(service, it, security) }
        val chip = security?.let { chipAuth(service, it) }
        val mrz = DG1File(dg1.inputStream()).mrzInfo
        return ChipRead(
            documentNumber = mrz.documentNumber.replace("<", ""),
            issuingState = mrz.issuingState.replace("<", ""),
            nationality = mrz.nationality.replace("<", ""),
            surname = mrz.primaryIdentifier.replace("<", " ").trim(),
            givenNames = mrz.secondaryIdentifier.replace("<", " ").trim(),
            dateOfBirth = mrz.dateOfBirth,
            dateOfExpiry = mrz.dateOfExpiry,
            portrait = chipPortrait(dg2),
            accessProtocol = protocol,
            signature = signature,
            clone = cloneResult(signature.status, listed, active, chip),
            durationMs = System.currentTimeMillis() - startedAt,
        )
    }

    private fun open(): PassportService {
        val card = CardService.getInstance(isoDep)
        card.open()
        isoDep.timeout = TRANSCEIVE_TIMEOUT_MS
        return PassportService(
            card,
            PassportService.NORMAL_MAX_TRANCEIVE_LENGTH,
            PassportService.DEFAULT_MAX_BLOCKSIZE,
            false,
            false,
        ).apply { open() }
    }

    private fun unlock(service: PassportService): String {
        val pace = runCatching { pace(service) }
            .onFailure { if (wasLost(it, isoDep)) throw it }
            .getOrDefault(false)
        service.sendSelectApplet(pace)
        if (pace) {
            return "PACE"
        }
        try {
            service.doBAC(bacKey)
        } catch (error: Exception) {
            throw if (wasLost(error, isoDep)) error else ChipReadException(ReadProblem.WRONG_KEY, error)
        }
        return "BAC"
    }

    private fun pace(service: PassportService): Boolean {
        val access = CardAccessFile(service.getInputStream(PassportService.EF_CARD_ACCESS))
        val info = access.securityInfos.filterIsInstance<PACEInfo>().firstOrNull() ?: return false
        service.doPACE(bacKey, info.objectIdentifier, PACEInfo.toParameterSpec(info.parameterId), null)
        return true
    }

    private fun activeAuth(service: PassportService, dg15: ByteArray, dg14: DG14File?): Boolean? {
        val publicKey = runCatching { DG15File(dg15.inputStream()).publicKey }.getOrNull() ?: return null
        val algorithm = dg14?.securityInfos?.filterIsInstance<ActiveAuthenticationInfo>()
            ?.firstOrNull()?.signatureAlgorithmOID
        val challenge = ByteArray(AA_CHALLENGE_BYTES).also(SecureRandom()::nextBytes)
        val response = runCatching { service.doAA(publicKey, null, null, challenge).response }.getOrNull()
            ?: return null
        return verifyActiveAuth(publicKey, challenge, response, algorithm)
    }

    private fun chipAuth(service: PassportService, dg14: DG14File): Boolean? {
        val key = dg14.chipAuthenticationPublicKeyInfos.firstOrNull() ?: return null
        val info = dg14.chipAuthenticationInfos.firstOrNull { key.keyId == null || it.keyId == key.keyId }
        return runCatching {
            service.doEACCA(key.keyId, info?.objectIdentifier, key.objectIdentifier, key.subjectPublicKey)
            service.file(PassportService.EF_DG1).isNotEmpty()
        }.getOrNull()
    }

    private fun PassportService.file(id: Short): ByteArray = getInputStream(id).use { it.readBytes() }

    private fun PassportService.optionalFile(id: Short): ByteArray? =
        runCatching { file(id) }.onFailure { if (wasLost(it, isoDep)) throw it }.getOrNull()
}
