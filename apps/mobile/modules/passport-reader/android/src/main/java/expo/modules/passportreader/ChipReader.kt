package expo.modules.passportreader

import android.nfc.Tag
import android.nfc.tech.IsoDep
import android.util.Base64
import net.sf.scuba.smartcards.CardService
import org.jmrtd.BACKey
import org.jmrtd.PassportService
import org.jmrtd.lds.CardAccessFile
import org.jmrtd.lds.PACEInfo
import org.jmrtd.lds.SODFile
import org.jmrtd.lds.icao.DG1File
import org.jmrtd.lds.icao.DG2File
import java.io.ByteArrayInputStream
import java.io.DataInputStream

internal fun readChip(
  tag: Tag,
  options: ReadOptions,
  progress: (String) -> Unit,
): Map<String, Any?> {
  val startedAt = System.currentTimeMillis()
  progress("connecting")
  val service = openPassportService(tag)
  val bacKey = BACKey(options.documentNumber, options.dateOfBirth, options.dateOfExpiry)

  progress("authenticating")
  val accessProtocol = authenticate(service, bacKey)

  progress("reading")
  val dg1Bytes = readAll(service.getInputStream(PassportService.EF_DG1))
  val dg2Bytes = readAll(service.getInputStream(PassportService.EF_DG2))
  val sodBytes = readAll(service.getInputStream(PassportService.EF_SOD))
  val activeAuthSupported = hasActiveAuthentication(service)

  val mrz = DG1File(ByteArrayInputStream(dg1Bytes)).mrzInfo
  val dg2 = DG2File(ByteArrayInputStream(dg2Bytes))
  val sod = SODFile(ByteArrayInputStream(sodBytes))

  progress("verifying")
  val signature = passiveAuthentication(sod, mapOf(1 to dg1Bytes, 2 to dg2Bytes), options.cscaPem)

  progress("done")
  return mapOf(
    "documentNumber" to mrz.documentNumber,
    "issuingState" to mrz.issuingState,
    "nationality" to mrz.nationality,
    "surname" to mrz.primaryIdentifier,
    "givenNames" to mrz.secondaryIdentifier,
    "dateOfBirth" to mrz.dateOfBirth,
    "dateOfExpiry" to mrz.dateOfExpiry,
    "sex" to mrz.gender.toString(),
    "portrait" to readPortrait(dg2),
    "accessProtocol" to accessProtocol,
    "signature" to signature,
    "activeAuth" to if (activeAuthSupported) "not-checked" else "not-supported",
    "durationMs" to (System.currentTimeMillis() - startedAt).toInt(),
  )
}

private fun openPassportService(tag: Tag): PassportService {
  val isoDep = IsoDep.get(tag) ?: throw IllegalStateException("Not an ISO-DEP chip.")
  isoDep.timeout = 10000
  val cardService = CardService.getInstance(isoDep)
  cardService.open()
  val service = PassportService(
    cardService,
    PassportService.NORMAL_MAX_TRANCEIVE_LENGTH,
    PassportService.DEFAULT_MAX_BLOCKSIZE,
    false,
    false,
  )
  service.open()
  return service
}

private fun authenticate(service: PassportService, bacKey: BACKey): String {
  var accessProtocol = "BAC"
  try {
    val cardAccess = CardAccessFile(service.getInputStream(PassportService.EF_CARD_ACCESS))
    for (info in cardAccess.securityInfos) {
      if (info is PACEInfo) {
        service.doPACE(
          bacKey,
          info.objectIdentifier,
          PACEInfo.toParameterSpec(info.parameterId),
          null,
        )
        accessProtocol = "PACE"
        break
      }
    }
  } catch (_: Exception) {
  }

  service.sendSelectApplet(accessProtocol == "PACE")
  if (accessProtocol != "PACE") {
    service.doBAC(bacKey)
  }
  return accessProtocol
}

private fun hasActiveAuthentication(service: PassportService): Boolean =
  try {
    service.getInputStream(PassportService.EF_DG15).read() >= 0
  } catch (_: Exception) {
    false
  }

private fun readPortrait(dg2: DG2File): Map<String, String>? {
  val faceImage = dg2.faceInfos.flatMap { it.faceImageInfos }.firstOrNull() ?: return null
  val bytes = ByteArray(faceImage.imageLength)
  DataInputStream(faceImage.imageInputStream).readFully(bytes)
  return mapOf(
    "base64" to Base64.encodeToString(bytes, Base64.NO_WRAP),
    "mimeType" to if (faceImage.mimeType == "image/jp2") "image/jp2" else "image/jpeg",
  )
}
