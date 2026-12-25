package et.passguard.officer

import et.passguard.officer.chip.bouncyCastle
import org.bouncycastle.asn1.ASN1ObjectIdentifier
import org.bouncycastle.asn1.DEROctetString
import org.bouncycastle.asn1.DERTaggedObject
import org.bouncycastle.asn1.BERTags
import org.bouncycastle.asn1.icao.DataGroupHash
import org.bouncycastle.asn1.icao.ICAOObjectIdentifiers
import org.bouncycastle.asn1.icao.LDSSecurityObject
import org.bouncycastle.asn1.x500.X500Name
import org.bouncycastle.asn1.x509.AlgorithmIdentifier
import org.bouncycastle.asn1.x509.BasicConstraints
import org.bouncycastle.asn1.x509.Extension
import org.bouncycastle.cert.jcajce.JcaCertStore
import org.bouncycastle.cert.jcajce.JcaX509CertificateConverter
import org.bouncycastle.cert.jcajce.JcaX509v3CertificateBuilder
import org.bouncycastle.cms.CMSProcessableByteArray
import org.bouncycastle.cms.CMSSignedDataGenerator
import org.bouncycastle.cms.jcajce.JcaSignerInfoGeneratorBuilder
import org.bouncycastle.operator.jcajce.JcaContentSignerBuilder
import org.bouncycastle.operator.jcajce.JcaDigestCalculatorProviderBuilder
import java.math.BigInteger
import java.security.KeyPair
import java.security.KeyPairGenerator
import java.security.MessageDigest
import java.security.cert.X509Certificate
import java.security.spec.AlgorithmParameterSpec
import java.security.spec.ECGenParameterSpec
import java.util.Date

const val SHA256_OID = "2.16.840.1.101.3.4.2.1"
const val SHA512_OID = "2.16.840.1.101.3.4.2.3"

fun rsaKeys(): KeyPair =
    KeyPairGenerator.getInstance("RSA", bouncyCastle).apply { initialize(2048) }.generateKeyPair()

fun ecKeys(curve: String): KeyPair = KeyPairGenerator.getInstance("EC", bouncyCastle)
    .apply { initialize(ECGenParameterSpec(curve)) }.generateKeyPair()

class Issuer(private val name: String = "CN=Test CSCA,C=UT") {
    private val keys = rsaKeys()
    val certificate: X509Certificate = issue(name, keys, authority = true)

    fun issue(subject: String, subjectKeys: KeyPair, authority: Boolean = false): X509Certificate {
        val day = 86_400_000L
        val now = System.currentTimeMillis()
        val builder = JcaX509v3CertificateBuilder(
            X500Name(name), BigInteger.valueOf(now), Date(now - day), Date(now + day),
            X500Name(subject), subjectKeys.public,
        )
        builder.addExtension(Extension.basicConstraints, true, BasicConstraints(authority))
        val signer = JcaContentSignerBuilder("SHA256withRSA").setProvider(bouncyCastle).build(keys.private)
        return JcaX509CertificateConverter().setProvider(bouncyCastle).getCertificate(builder.build(signer))
    }
}

fun makeSod(
    groups: Map<Int, ByteArray>,
    keys: KeyPair,
    certificate: X509Certificate,
    signature: String,
    digestOid: String = SHA256_OID,
    parameters: AlgorithmParameterSpec? = null,
    embedCertificate: Boolean = true,
): ByteArray {
    val digest = MessageDigest.getInstance(digestOid, bouncyCastle)
    val hashes = groups.map { (number, bytes) -> DataGroupHash(number, DEROctetString(digest.digest(bytes))) }
    val content = LDSSecurityObject(AlgorithmIdentifier(ASN1ObjectIdentifier(digestOid)), hashes.toTypedArray())
    val signer = (if (parameters == null) JcaContentSignerBuilder(signature) else JcaContentSignerBuilder(signature, parameters))
        .setProvider(bouncyCastle).build(keys.private)
    val generator = CMSSignedDataGenerator()
    generator.addSignerInfoGenerator(
        JcaSignerInfoGeneratorBuilder(JcaDigestCalculatorProviderBuilder().setProvider(bouncyCastle).build())
            .build(signer, certificate),
    )
    if (embedCertificate) {
        generator.addCertificates(JcaCertStore(listOf(certificate)))
    }
    val signed = generator.generate(
        CMSProcessableByteArray(ICAOObjectIdentifiers.id_icao_ldsSecurityObject, content.encoded),
        true,
    )
    return DERTaggedObject(true, BERTags.APPLICATION, 23, signed.toASN1Structure()).encoded
}
