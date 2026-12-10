package expo.modules.passportreader

import org.jmrtd.lds.SODFile
import java.io.ByteArrayInputStream
import java.security.MessageDigest
import java.security.Signature
import java.security.cert.CertificateFactory
import java.security.cert.X509Certificate
import java.security.spec.MGF1ParameterSpec
import java.security.spec.PSSParameterSpec

internal fun passiveAuthentication(
  sod: SODFile,
  dataGroups: Map<Int, ByteArray>,
  cscaPem: List<String>,
): Map<String, Any?> {
  val hashesMatch = hashesMatch(sod, dataGroups)
  val signer: X509Certificate? = sod.docSigningCertificate
  val signatureValid = signer != null && sodSignatureValid(sod, signer)
  val chainValid = signer != null &&
    loadCertificates(cscaPem).any { csca -> chainsToCsca(signer, csca) }

  val status = when {
    !hashesMatch || !signatureValid -> "failed"
    chainValid -> "verified"
    else -> "signed-unanchored"
  }

  return mapOf(
    "status" to status,
    "hashesMatch" to hashesMatch,
    "signatureValid" to signatureValid,
    "chainValid" to chainValid,
    "digestAlgorithm" to sod.digestAlgorithm,
    "signerSubject" to signer?.subjectX500Principal?.name,
  )
}

private fun hashesMatch(sod: SODFile, dataGroups: Map<Int, ByteArray>): Boolean {
  val digest = MessageDigest.getInstance(sod.digestAlgorithm)
  val storedHashes = sod.dataGroupHashes
  return dataGroups.all { (number, bytes) ->
    val expected = storedHashes[number]
    expected != null && MessageDigest.isEqual(expected, digest.digest(bytes))
  }
}

private fun sodSignatureValid(sod: SODFile, signer: X509Certificate): Boolean =
  try {
    var algorithm = sod.digestEncryptionAlgorithm
    val isPss = algorithm == "SSAwithRSA/PSS"
    if (isPss) algorithm = "SHA256withRSA/PSS"
    val verifier = Signature.getInstance(algorithm)
    if (isPss) {
      verifier.setParameter(
        PSSParameterSpec("SHA-256", "MGF1", MGF1ParameterSpec.SHA256, 32, 1),
      )
    }
    verifier.initVerify(signer)
    verifier.update(sod.eContent)
    verifier.verify(sod.encryptedDigest)
  } catch (_: Exception) {
    false
  }

private fun chainsToCsca(signer: X509Certificate, csca: X509Certificate): Boolean =
  try {
    signer.checkValidity()
    csca.checkValidity()
    require(csca.basicConstraints >= 0)
    require(signer.issuerX500Principal == csca.subjectX500Principal)
    val cscaKeyUsage = csca.keyUsage
    require(cscaKeyUsage == null || (cscaKeyUsage.size > 5 && cscaKeyUsage[5]))
    val signerKeyUsage = signer.keyUsage
    require(signerKeyUsage == null || (signerKeyUsage.isNotEmpty() && signerKeyUsage[0]))
    signer.verify(csca.publicKey)
    true
  } catch (_: Exception) {
    false
  }

private fun loadCertificates(pems: List<String>): List<X509Certificate> {
  val factory = CertificateFactory.getInstance("X.509")
  return pems.mapNotNull { pem ->
    try {
      factory.generateCertificate(ByteArrayInputStream(pem.toByteArray())) as X509Certificate
    } catch (_: Exception) {
      null
    }
  }
}
