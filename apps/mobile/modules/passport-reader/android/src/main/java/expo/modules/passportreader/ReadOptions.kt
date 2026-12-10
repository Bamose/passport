package expo.modules.passportreader

import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record

class ReadOptions : Record {
  @Field val documentNumber: String = ""

  @Field val dateOfBirth: String = ""

  @Field val dateOfExpiry: String = ""

  @Field val cscaPem: List<String> = emptyList()

  @Field val timeoutMs: Int = 45000
}
