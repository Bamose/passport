package et.passguard.officer

import et.passguard.officer.check.ChipClone
import et.passguard.officer.check.ChipSignature
import et.passguard.officer.check.Decision
import et.passguard.officer.check.Evaluation
import et.passguard.officer.check.FaceScores
import et.passguard.officer.check.Light
import et.passguard.officer.check.LightKey
import et.passguard.officer.check.MorphMode
import et.passguard.officer.check.Reason
import et.passguard.officer.check.TrustAnchor
import et.passguard.officer.check.Verdict
import et.passguard.officer.check.evaluateCheck
import et.passguard.officer.check.needsOverrideReason
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

private val MATCHING = FaceScores(0.8, 0.8, 0.8, 0.9, 0.1, 0.1)

class EvaluateTest {
    private fun evaluate(
        signature: ChipSignature = ChipSignature.VERIFIED,
        clone: ChipClone = ChipClone.NOT_CHECKED,
        scores: FaceScores = MATCHING,
        mode: MorphMode = MorphMode.OFF,
    ): Evaluation = evaluateCheck(signature, clone, scores, mode)

    @Test
    fun `unverified, uncheckable, failed and missing references always require review`() {
        (ChipSignature.entries - ChipSignature.VERIFIED).forEach {
            assertEquals(it.name, Verdict.REVIEW, evaluate(it).verdict)
        }
    }

    @Test
    fun `a verified reference and matching comparisons may be clear`() {
        val result = evaluate()
        assertEquals(Verdict.CLEAR, result.verdict)
        assertEquals(Light.GREY, result.lights[LightKey.CLONE])
    }

    @Test
    fun `a missing comparison is unavailable and requires review`() {
        val result = evaluate(scores = MATCHING.copy(chipVsLive = null))
        assertEquals(Verdict.REVIEW, result.verdict)
        assertTrue(Reason.COMPARISON_UNAVAILABLE in result.reasons)
        assertFalse(Reason.FACE_NOT_FOUND in result.reasons)
    }

    @Test
    fun `a failed clone check or liveness signal requires review`() {
        assertEquals(Verdict.REVIEW, evaluate(clone = ChipClone.FAILED).verdict)
        assertEquals(Verdict.REVIEW, evaluate(scores = MATCHING.copy(liveness = 0.1)).verdict)
    }

    @Test
    fun `morph signals affect advisory mode but not silent mode`() {
        val scores = MATCHING.copy(morphDifferential = 0.9)
        val silent = evaluate(scores = scores, mode = MorphMode.SILENT)
        val advisory = evaluate(scores = scores, mode = MorphMode.ADVISORY)
        assertEquals(Verdict.CLEAR, silent.verdict)
        assertFalse(Reason.MORPH_SUSPECTED in silent.reasons)
        assertEquals(Verdict.REVIEW, advisory.verdict)
        assertTrue(Reason.MORPH_SUSPECTED in advisory.reasons)
    }

    @Test
    fun `an uncheckable signature is amber, compared, and never a trusted reference`() {
        val result = evaluate(ChipSignature.UNVERIFIABLE)
        assertEquals(Light.AMBER, result.lights[LightKey.SIGNATURE])
        assertEquals(Light.GREEN, result.lights[LightKey.PRINTED_VS_CHIP])
        assertEquals(TrustAnchor.NONE, result.trustAnchor)
        assertEquals(
            listOf(
                Reason.CHIP_SIGNATURE_UNVERIFIABLE,
                Reason.PRINTED_MATCHES_CHIP,
                Reason.LIVE_MATCHES_CHIP,
                Reason.PRINTED_MATCHES_LIVE,
                Reason.NO_TRUSTED_REFERENCE,
            ),
            result.reasons,
        )
    }

    @Test
    fun `a decision against the advisory needs a reason`() {
        assertFalse(needsOverrideReason(Verdict.CLEAR, Decision.ADMIT))
        assertFalse(needsOverrideReason(Verdict.REVIEW, Decision.REFER))
        assertTrue(needsOverrideReason(Verdict.REVIEW, Decision.ADMIT))
        assertTrue(needsOverrideReason(Verdict.CLEAR, Decision.REFER))
    }
}
