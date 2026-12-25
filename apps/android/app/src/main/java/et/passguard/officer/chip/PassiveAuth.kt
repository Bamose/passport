package et.passguard.officer.chip

import et.passguard.officer.check.ChipSignature
import org.bouncycastle.asn1.ASN1OctetString
import org.bouncycastle.asn1.ASN1Primitive
import org.bouncycastle.asn1.ASN1TaggedObject
import org.bouncycastle.asn1.cms.ContentInfo
import org.bouncycastle.asn1.icao.LDSSecurityObject
import org.bouncycastle.cert.X509CertificateHolder
import org.bouncycastle.cert.jcajce.JcaX509CertificateConverter
import org.bouncycastle.cms.CMSSignedData
import org.bouncycastle.cms.CMSSignerDigestMismatchException
import org.bouncycastle.cms.SignerInformation
import org.bouncycastle.cms.jcajce.JcaSimpleSignerInfoVerifierBuilder
import org.bouncycastle.jce.provider.BouncyCastleProvider
import java.security.MessageDigest
import java.security.SignatureException
import java.security.cert.X509Certificate

internal val bouncyCastle = BouncyCastleProvider()

private enum class Proof { VALID, INVALID, UNKNOWN }

data class PassiveAuth(
    val status: ChipSignature,
    val listedGroups: Set<Int> = emptySet(),
    val digestAlgorithm: String? = null,
    val signatureAlgorithm: String? = null,
    val signerSubject: String? = null,
)

private class SecurityObject(sodBytes: ByteArray) {
    val signed = CMSSignedData(ContentInfo.getInstance(unwrap(sodBytes)))
    val hashes: LDSSecurityObject =
        LDSSecurityObject.getInstance(ASN1Primitive.fromByteArray(signed.signedContent.content as ByteArray))
    val signer: SignerInformation = signed.signerInfos.signers.first()
    val byGroup: Map<Int, ByteArray> = hashes.datagroupHash.associate {
        it.dataGroupNumber to ASN1OctetString.getInstance(it.dataGroupHashValue).octets
    }

    @Suppress("UNCHECKED_CAST")
    val certificate: X509Certificate? =
        (signed.certificates.getMatches(signer.sid as org.bouncycastle.util.Selector<X509CertificateHolder>))
            .firstOrNull()
            ?.let { runCatching { JcaX509CertificateConverter().setProvider(bouncyCastle).getCertificate(it) }.getOrNull() }

    private fun unwrap(bytes: ByteArray): ASN1Primitive {
        val parsed = ASN1Primitive.fromByteArray(bytes)
        return if (parsed is ASN1TaggedObject) parsed.explicitBaseObject.toASN1Primitive() else parsed
    }
}

fun passiveAuthentication(
    sodBytes: ByteArray,
    dataGroups: Map<Int, ByteArray>,
    anchors: List<X509Certificate>,
): PassiveAuth {
    val sod = runCatching { SecurityObject(sodBytes) }.getOrNull()
        ?: return PassiveAuth(ChipSignature.UNVERIFIABLE)
    val hashes = hashProof(sod, dataGroups)
    val signature = signatureProof(sod)
    val status = when {
        hashes == Proof.INVALID || signature == Proof.INVALID -> ChipSignature.FAILED
        hashes == Proof.UNKNOWN || signature == Proof.UNKNOWN -> ChipSignature.UNVERIFIABLE
        anchors.any { chainsTo(sod.certificate, it) } -> ChipSignature.VERIFIED
        else -> ChipSignature.SIGNED_UNANCHORED
    }
    return PassiveAuth(
        status = status,
        listedGroups = sod.byGroup.keys,
        digestAlgorithm = sod.hashes.digestAlgorithmIdentifier.algorithm.id,
        signatureAlgorithm = sod.signer.encryptionAlgOID,
        signerSubject = sod.certificate?.subjectX500Principal?.name,
    )
}

private fun hashProof(sod: SecurityObject, dataGroups: Map<Int, ByteArray>): Proof {
    val algorithm = sod.hashes.digestAlgorithmIdentifier.algorithm.id
    val digest = runCatching { MessageDigest.getInstance(algorithm, bouncyCastle) }.getOrNull()
        ?: return Proof.UNKNOWN
    val intact = dataGroups.all { (number, bytes) ->
        val expected = sod.byGroup[number]
        expected != null && MessageDigest.isEqual(expected, digest.digest(bytes))
    }
    return if (intact) Proof.VALID else Proof.INVALID
}

private fun signatureProof(sod: SecurityObject): Proof {
    val certificate = sod.certificate ?: return Proof.UNKNOWN
    return try {
        val verifier = JcaSimpleSignerInfoVerifierBuilder()
            .setProvider(bouncyCastle)
            .build(certificate.publicKey)
        if (sod.signer.verify(verifier)) Proof.VALID else Proof.INVALID
    } catch (_: CMSSignerDigestMismatchException) {
        Proof.INVALID
    } catch (error: Exception) {
        val rejected = generateSequence<Throwable>(error) { it.cause }.any { it is SignatureException }
        if (rejected) Proof.INVALID else Proof.UNKNOWN
    }
}

private fun chainsTo(signer: X509Certificate?, anchor: X509Certificate): Boolean = runCatching {
    requireNotNull(signer)
    signer.checkValidity()
    anchor.checkValidity()
    require(anchor.basicConstraints >= 0)
    require(signer.issuerX500Principal == anchor.subjectX500Principal)
    require(anchor.keyUsage?.getOrNull(CERT_SIGN) ?: true)
    require(signer.keyUsage?.getOrNull(DIGITAL_SIGNATURE) ?: true)
    signer.verify(anchor.publicKey, bouncyCastle)
}.isSuccess

private const val DIGITAL_SIGNATURE = 0
private const val CERT_SIGN = 5
