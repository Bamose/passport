package expo.modules.passportreader

import java.io.ByteArrayOutputStream
import java.io.InputStream

internal fun readAll(input: InputStream): ByteArray {
  val output = ByteArrayOutputStream()
  val buffer = ByteArray(4096)
  while (true) {
    val read = input.read(buffer)
    if (read < 0) break
    output.write(buffer, 0, read)
  }
  return output.toByteArray()
}
