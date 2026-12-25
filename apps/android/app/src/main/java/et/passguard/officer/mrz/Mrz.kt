package et.passguard.officer.mrz

private val WEIGHTS = intArrayOf(7, 3, 1)
private const val LINE_LENGTH = 44

enum class MrzField { DOCUMENT_NUMBER, DATE_OF_BIRTH, DATE_OF_EXPIRY, COMPOSITE }

data class MrzKey(
    val documentNumber: String,
    val dateOfBirth: String,
    val dateOfExpiry: String,
    val issuingState: String,
)

data class ParsedMrz(
    val key: MrzKey,
    val nationality: String,
    val surname: String,
    val givenNames: String,
    val sex: String,
    val errors: List<MrzField>,
) {
    val valid: Boolean get() = errors.isEmpty()
}

private fun charValue(char: Char): Int = when (char) {
    '<' -> 0
    in '0'..'9' -> char - '0'
    in 'A'..'Z' -> char - 'A' + 10
    else -> -1
}

fun checkDigit(field: String): Int {
    var sum = 0
    field.forEachIndexed { index, char ->
        val value = charValue(char)
        if (value < 0) {
            return -1
        }
        sum += value * WEIGHTS[index % 3]
    }
    return sum % 10
}

private fun clean(value: String) = value.replace('<', ' ').trim().replace(Regex("\\s+"), " ")

fun parseTd3(input: String): ParsedMrz? {
    val lines = input.uppercase().lines().map { it.replace(Regex("\\s"), "") }.filter(String::isNotEmpty)
    if (lines.size < 2 || lines[0].length != LINE_LENGTH || lines[1].length != LINE_LENGTH) {
        return null
    }
    val (line1, line2) = lines
    val names = line1.substring(5).split("<<")
    val composite = line2.substring(0, 10) + line2.substring(13, 20) + line2.substring(21, 43)
    val checks = listOf(
        Triple(MrzField.DOCUMENT_NUMBER, line2.substring(0, 9), line2[9]),
        Triple(MrzField.DATE_OF_BIRTH, line2.substring(13, 19), line2[19]),
        Triple(MrzField.DATE_OF_EXPIRY, line2.substring(21, 27), line2[27]),
        Triple(MrzField.COMPOSITE, composite, line2[43]),
    )
    return ParsedMrz(
        key = MrzKey(
            documentNumber = line2.substring(0, 9).replace("<", ""),
            dateOfBirth = line2.substring(13, 19),
            dateOfExpiry = line2.substring(21, 27),
            issuingState = line1.substring(2, 5).replace("<", ""),
        ),
        nationality = line2.substring(10, 13).replace("<", ""),
        surname = clean(names.getOrElse(0) { "" }),
        givenNames = clean(names.getOrElse(1) { "" }),
        sex = line2[20].toString(),
        errors = checks.filter { (_, value, digit) -> checkDigit(value).toString() != digit.toString() }
            .map { it.first },
    )
}

fun isYymmdd(value: String): Boolean =
    Regex("\\d{6}").matches(value) &&
        value.substring(2, 4).toInt() in 1..12 &&
        value.substring(4, 6).toInt() in 1..31

fun invalidFields(key: MrzKey): Set<MrzInput> = buildSet {
    if (!Regex("[A-Z0-9]{1,9}").matches(key.documentNumber)) add(MrzInput.DOCUMENT_NUMBER)
    if (!isYymmdd(key.dateOfBirth)) add(MrzInput.DATE_OF_BIRTH)
    if (!isYymmdd(key.dateOfExpiry)) add(MrzInput.DATE_OF_EXPIRY)
    if (!Regex("[A-Z]{1,3}").matches(key.issuingState)) add(MrzInput.ISSUING_STATE)
}

enum class MrzInput { DOCUMENT_NUMBER, DATE_OF_BIRTH, DATE_OF_EXPIRY, ISSUING_STATE }
