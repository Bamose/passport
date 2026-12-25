package et.passguard.officer.chip

import android.content.Context
import java.security.cert.CertificateFactory
import java.security.cert.X509Certificate

fun loadTrustStore(context: Context): List<X509Certificate> {
    val factory = CertificateFactory.getInstance("X.509", bouncyCastle)
    return context.assets.list("csca").orEmpty().mapNotNull { name ->
        runCatching {
            context.assets.open("csca/$name").use { factory.generateCertificate(it) as X509Certificate }
        }.getOrNull()
    }
}
