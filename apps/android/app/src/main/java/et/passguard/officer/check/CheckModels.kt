package et.passguard.officer.check

enum class ChipSignature(val wire: String) {
    VERIFIED("verified"),
    SIGNED_UNANCHORED("signed-unanchored"),
    UNVERIFIABLE("unverifiable"),
    FAILED("failed"),
    NOT_READ("not-read"),
}

enum class ChipClone(val wire: String) {
    PASSED("passed"),
    FAILED("failed"),
    NOT_SUPPORTED("not-supported"),
    NOT_CHECKED("not-checked"),
}

enum class TrustAnchor(val wire: String) {
    CHIP_VERIFIED("chip-verified"),
    CHIP_UNANCHORED("chip-unanchored"),
    NONE("none"),
}

enum class Light(val wire: String) { GREEN("green"), AMBER("amber"), RED("red"), GREY("grey") }

enum class Verdict(val wire: String) { CLEAR("clear"), REVIEW("review") }

enum class Decision(val wire: String) { ADMIT("admit"), REFER("refer") }

enum class MorphMode(val wire: String) { OFF("off"), SILENT("silent"), ADVISORY("advisory") }

enum class LightKey(val wire: String) {
    SIGNATURE("signature"),
    CLONE("clone"),
    PRINTED_VS_CHIP("printedVsChip"),
    CHIP_VS_LIVE("chipVsLive"),
    PRINTED_VS_LIVE("printedVsLive"),
    MORPH("morph"),
}

data class FaceScores(
    val printedVsChip: Double? = null,
    val chipVsLive: Double? = null,
    val printedVsLive: Double? = null,
    val liveness: Double? = null,
    val morphDifferential: Double? = null,
    val morphSingle: Double? = null,
)

data class Evaluation(
    val trustAnchor: TrustAnchor,
    val lights: Map<LightKey, Light>,
    val reasons: List<Reason>,
    val verdict: Verdict,
)

fun needsOverrideReason(verdict: Verdict, decision: Decision): Boolean =
    (verdict == Verdict.CLEAR) != (decision == Decision.ADMIT)
