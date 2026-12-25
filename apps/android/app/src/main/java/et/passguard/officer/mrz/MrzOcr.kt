package et.passguard.officer.mrz

private const val LINE = 44
private const val MAX_VARIANTS = 64
private val SHORT_NAME_LINE = Regex("^P[A-Z<][A-Z]{3}[A-Z<]*<<[A-Z]")

private val TO_DIGIT = mapOf(
    'O' to '0', 'Q' to '0', 'D' to '0', 'I' to '1', 'L' to '1',
    'Z' to '2', 'S' to '5', 'G' to '6', 'B' to '8',
)
private val TO_LETTER = mapOf('0' to 'O', '1' to 'I', '2' to 'Z', '5' to 'S', '6' to 'G', '8' to 'B')
private val DIGIT_SPANS = listOf(9 until 10, 13 until 20, 21 until 28, 42 until 44)
private val LETTER_SPANS = listOf(10 until 13)

private fun normalizeLine(raw: String) = raw.uppercase()
    .replace("«", "<<")
    .replace(Regex("[‹(\\[{]"), "<")
    .replace(Regex("\\s+"), "")
    .replace(Regex("[^A-Z0-9<]"), "<")

private fun fit(line: String): String? = when {
    line.length >= LINE -> line.take(LINE)
    line.length >= LINE - 4 -> line.padEnd(LINE, '<')
    else -> null
}

private fun mapSpans(line: String, spans: List<IntRange>, map: Map<Char, Char>): String {
    val chars = line.toCharArray()
    spans.forEach { span -> span.forEach { chars[it] = map[chars[it]] ?: chars[it] } }
    return String(chars)
}

private fun fixLine1(line: String): String {
    val head = "P" + line.substring(1, 2).replace(Regex("[^A-Z<]"), "<")
    val rest = line.substring(2).map { if (it.isDigit()) TO_LETTER[it] ?: '<' else it }.joinToString("")
    return head + rest.replace("<K<", "<<<")
}

private fun documentNumberVariants(field: String): List<String> {
    var variants = listOf("")
    field.forEach { char ->
        val other = TO_DIGIT[char] ?: TO_LETTER[char]
        variants = variants.flatMap { if (other == null) listOf(it + char) else listOf(it + char, it + other) }
        if (variants.size > MAX_VARIANTS) {
            return listOf(field)
        }
    }
    return variants
}

private fun fixDocumentNumber(line: String): String {
    val match = documentNumberVariants(line.take(9))
        .firstOrNull { checkDigit(it).toString() == line[9].toString() }
    return if (match == null) line else match + line.substring(9)
}

private fun fixLine2(line: String) =
    fixDocumentNumber(mapSpans(mapSpans(line, DIGIT_SPANS, TO_DIGIT), LETTER_SPANS, TO_LETTER))

private fun candidateLines(text: String): List<String> = text.lines()
    .map(::normalizeLine)
    .flatMap { if (it.length >= LINE * 2 - 4) listOf(it.take(LINE), it.substring(LINE)) else listOf(it) }
    .filter { it.contains('<') && (it.length >= LINE - 4 || SHORT_NAME_LINE.containsMatchIn(it)) }

fun extractMrz(text: String): String? {
    val lines = candidateLines(text)
    val start = lines.indexOfFirst { it.startsWith('P') }
    if (start < 0 || start + 1 >= lines.size) {
        return null
    }
    val line1 = lines[start].take(LINE).padEnd(LINE, '<')
    val line2 = fit(lines[start + 1]) ?: return null
    return fixLine1(line1) + "\n" + fixLine2(line2)
}
