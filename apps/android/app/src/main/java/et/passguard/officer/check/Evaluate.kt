package et.passguard.officer.check

data class Thresholds(
    val printedVsChip: Double = 0.4,
    val chipVsLive: Double = 0.45,
    val printedVsLive: Double = 0.4,
    val liveness: Double = 0.5,
    val morph: Double = 0.5,
)

private val SIGNATURE_REASONS = mapOf(
    ChipSignature.VERIFIED to Reason.CHIP_SIGNATURE_VERIFIED,
    ChipSignature.SIGNED_UNANCHORED to Reason.CHIP_SIGNED_UNANCHORED,
    ChipSignature.UNVERIFIABLE to Reason.CHIP_SIGNATURE_UNVERIFIABLE,
    ChipSignature.FAILED to Reason.CHIP_SIGNATURE_FAILED,
)

private fun trustAnchorFor(signature: ChipSignature) = when (signature) {
    ChipSignature.VERIFIED -> TrustAnchor.CHIP_VERIFIED
    ChipSignature.SIGNED_UNANCHORED -> TrustAnchor.CHIP_UNANCHORED
    else -> TrustAnchor.NONE
}

private fun signatureLight(signature: ChipSignature) = when (signature) {
    ChipSignature.VERIFIED -> Light.GREEN
    ChipSignature.SIGNED_UNANCHORED, ChipSignature.UNVERIFIABLE -> Light.AMBER
    ChipSignature.FAILED -> Light.RED
    ChipSignature.NOT_READ -> Light.GREY
}

private fun cloneLight(clone: ChipClone) = when (clone) {
    ChipClone.PASSED -> Light.GREEN
    ChipClone.FAILED -> Light.RED
    else -> Light.GREY
}

private fun MutableList<Reason>.matchLight(
    score: Double?,
    threshold: Double,
    match: Reason,
    mismatch: Reason,
): Light {
    if (score == null) {
        if (Reason.COMPARISON_UNAVAILABLE !in this) {
            add(Reason.COMPARISON_UNAVAILABLE)
        }
        return Light.AMBER
    }
    val passed = score >= threshold
    add(if (passed) match else mismatch)
    return if (passed) Light.GREEN else Light.RED
}

private fun MutableList<Reason>.morphLight(
    mode: MorphMode,
    chipUsable: Boolean,
    score: Double?,
    threshold: Double,
): Light {
    if (mode != MorphMode.ADVISORY || !chipUsable || score == null) {
        return Light.GREY
    }
    if (score >= threshold) {
        add(Reason.MORPH_SUSPECTED)
        return Light.AMBER
    }
    return Light.GREEN
}

fun evaluateCheck(
    signature: ChipSignature,
    clone: ChipClone,
    scores: FaceScores,
    morphMode: MorphMode,
    thresholds: Thresholds = Thresholds(),
): Evaluation {
    val reasons = mutableListOf<Reason>()
    val chipUsable = signature != ChipSignature.FAILED && signature != ChipSignature.NOT_READ
    val trustAnchor = trustAnchorFor(signature)
    SIGNATURE_REASONS[signature]?.let(reasons::add)
    if (clone == ChipClone.FAILED) {
        reasons += Reason.CHIP_CLONE_FAILED
    }
    val printedVsChip = if (chipUsable) {
        reasons.matchLight(
            scores.printedVsChip, thresholds.printedVsChip,
            Reason.PRINTED_MATCHES_CHIP, Reason.PRINTED_MISMATCH_CHIP,
        )
    } else {
        Light.GREY
    }
    val chipVsLive = if (chipUsable) {
        reasons.matchLight(
            scores.chipVsLive, thresholds.chipVsLive,
            Reason.LIVE_MATCHES_CHIP, Reason.LIVE_MISMATCH_CHIP,
        )
    } else {
        Light.GREY
    }
    val printedVsLive = reasons.matchLight(
        scores.printedVsLive, thresholds.printedVsLive,
        Reason.PRINTED_MATCHES_LIVE, Reason.PRINTED_MISMATCH_LIVE,
    )
    if (trustAnchor == TrustAnchor.NONE) {
        reasons += Reason.NO_TRUSTED_REFERENCE
    }
    if (scores.liveness != null && scores.liveness < thresholds.liveness) {
        reasons += Reason.LIVENESS_FAILED
    }
    val lights = linkedMapOf(
        LightKey.SIGNATURE to signatureLight(signature),
        LightKey.CLONE to cloneLight(clone),
        LightKey.PRINTED_VS_CHIP to printedVsChip,
        LightKey.CHIP_VS_LIVE to chipVsLive,
        LightKey.PRINTED_VS_LIVE to printedVsLive,
        LightKey.MORPH to reasons.morphLight(morphMode, chipUsable, scores.morphDifferential, thresholds.morph),
    )
    val concern = lights.values.any { it == Light.RED || it == Light.AMBER }
    val clear = trustAnchor == TrustAnchor.CHIP_VERIFIED && !concern && Reason.LIVENESS_FAILED !in reasons
    return Evaluation(trustAnchor, lights, reasons, if (clear) Verdict.CLEAR else Verdict.REVIEW)
}
