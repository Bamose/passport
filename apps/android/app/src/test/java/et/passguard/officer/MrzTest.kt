package et.passguard.officer

import et.passguard.officer.mrz.MrzField
import et.passguard.officer.mrz.MrzInput
import et.passguard.officer.mrz.MrzKey
import et.passguard.officer.mrz.checkDigit
import et.passguard.officer.mrz.extractMrz
import et.passguard.officer.mrz.invalidFields
import et.passguard.officer.mrz.parseTd3
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

private const val LINE1 = "P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<"
private const val LINE2 = "L898902C36UTO7408122F1204159ZE184226B<<<<<10"

class MrzTest {
    private fun assertReads(text: String) {
        val mrz = extractMrz(text)
        assertNotNull("no MRZ found", mrz)
        assertEquals("$LINE1\n$LINE2", mrz)
        assertTrue(parseTd3(mrz!!)!!.valid)
    }

    @Test
    fun `reads a clean MRZ surrounded by other page text`() =
        assertReads("PASSPORT\nRepublic of Utopia\nERIKSSON\n$LINE1\n$LINE2\n")

    @Test
    fun `fixes O and 0 swaps in number and name fields`() = assertReads(
        "P<UT0ERIKSS0N<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UT07408I22F12O4159ZE184226B<<<<<1O",
    )

    @Test
    fun `removes spaces and maps stray symbols to fillers`() = assertReads(
        "P < UTO ERIKSSON « ANNA < MARIA <<<<<<<<<<<<<<<<<<<\nL898902C3 6UTO 7408122 F1204159 ZE184226B<<<<< 10",
    )

    @Test
    fun `splits two MRZ lines read as one`() = assertReads(LINE1 + LINE2)

    @Test
    fun `pads a first line whose trailing fillers were dropped`() =
        assertReads("${LINE1.take(41)}\n$LINE2")

    @Test
    fun `picks the document number variant that passes its check digit`() =
        assertReads("$LINE1\nL8989O2C36UTO7408122F1204159ZE184226B<<<<<10")

    @Test
    fun `returns null when no MRZ is present`() =
        assertNull(extractMrz("PASSPORT\nNo machine readable zone"))

    @Test
    fun `parses every field`() {
        val mrz = parseTd3("$LINE1\n$LINE2")!!
        assertEquals(MrzKey("L898902C3", "740812", "120415", "UTO"), mrz.key)
        assertEquals("ERIKSSON", mrz.surname)
        assertEquals("ANNA MARIA", mrz.givenNames)
        assertEquals("F", mrz.sex)
    }

    @Test
    fun `reports which check digit failed`() {
        val mrz = parseTd3("$LINE1\n${LINE2.replaceRange(13, 14, "8")}")!!
        assertEquals(listOf(MrzField.DATE_OF_BIRTH, MrzField.COMPOSITE), mrz.errors)
    }

    @Test
    fun `check digit follows ICAO 9303`() {
        assertEquals(6, checkDigit("L898902C3"))
        assertEquals(-1, checkDigit("l8"))
    }

    @Test
    fun `manual entry flags bad fields`() {
        assertTrue(invalidFields(MrzKey("EP1234567", "900315", "300314", "ETH")).isEmpty())
        assertEquals(
            MrzInput.entries.toSet(),
            invalidFields(MrzKey("", "901315", "300332", "E1")),
        )
    }

    @Test
    fun `a name line without its trailing fillers is still read`() {
        val text = "SPECIMEN PASSPORT\nERIKSSON\nP<UTOERIKSSON<<ANNA<MARIA<\nL898902C36UTO74O8122F1204159ZE184226B<<<<<10"
        val mrz = parseTd3(extractMrz(text)!!)!!
        assertTrue(mrz.valid)
        assertEquals("ERIKSSON", mrz.surname)
        assertEquals("UTO", mrz.key.issuingState)
        assertEquals("740812", mrz.key.dateOfBirth)
    }
}
