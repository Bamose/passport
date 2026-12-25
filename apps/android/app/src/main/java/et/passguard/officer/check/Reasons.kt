package et.passguard.officer.check

enum class Reason(val en: String, val am: String, val light: Light) {
    CHIP_SIGNATURE_VERIFIED(
        "Chip signature verified against the issuing country certificate",
        "የቺፑ ፊርማ በአውጪው ሀገር ሰርተፍኬት ተረጋግጧል",
        Light.GREEN,
    ),
    CHIP_SIGNED_UNANCHORED(
        "Chip data is signed, but the issuing country certificate is not in the trust store",
        "የቺፑ መረጃ ተፈርሟል፤ ነገር ግን የአውጪው ሀገር ሰርተፍኬት አልተገኘም",
        Light.AMBER,
    ),
    CHIP_SIGNATURE_UNVERIFIABLE(
        "Chip was read, but its signature could not be checked on this device",
        "ቺፑ ተነቧል፤ ነገር ግን ፊርማውን በዚህ መሣሪያ ማረጋገጥ አልተቻለም",
        Light.AMBER,
    ),
    CHIP_SIGNATURE_FAILED(
        "Chip data does not match its signature: possible tampering",
        "የቺፑ መረጃ ከፊርማው ጋር አይዛመድም: ተቀይሮ ሊሆን ይችላል",
        Light.RED,
    ),
    CHIP_CLONE_FAILED(
        "Chip failed the anti-cloning check: possible cloned chip",
        "ቺፑ የቅጂ ምርመራውን አላለፈም: የተቀዳ ቺፕ ሊሆን ይችላል",
        Light.RED,
    ),
    PRINTED_MATCHES_CHIP(
        "Printed photo matches the chip photo",
        "የታተመው ፎቶ ከቺፑ ፎቶ ጋር ይመሳሰላል",
        Light.GREEN,
    ),
    PRINTED_MISMATCH_CHIP(
        "Printed photo does not match the chip photo: possible photo swap",
        "የታተመው ፎቶ ከቺፑ ፎቶ ጋር አይመሳሰልም: ፎቶ ተቀይሮ ሊሆን ይችላል",
        Light.RED,
    ),
    LIVE_MATCHES_CHIP(
        "Traveller matches the chip photo",
        "ተጓዡ ከቺፑ ፎቶ ጋር ይመሳሰላል",
        Light.GREEN,
    ),
    LIVE_MISMATCH_CHIP(
        "Traveller does not match the chip photo: possible impostor",
        "ተጓዡ ከቺፑ ፎቶ ጋር አይመሳሰልም: ሌላ ሰው ሊሆን ይችላል",
        Light.RED,
    ),
    PRINTED_MATCHES_LIVE(
        "Printed photo matches the traveller",
        "የታተመው ፎቶ ከተጓዡ ጋር ይመሳሰላል",
        Light.GREEN,
    ),
    PRINTED_MISMATCH_LIVE(
        "Printed photo does not match the traveller",
        "የታተመው ፎቶ ከተጓዡ ጋር አይመሳሰልም",
        Light.RED,
    ),
    LIVENESS_FAILED(
        "Live capture may be a photo or a screen: capture again",
        "የቀጥታ ምስሉ ፎቶ ወይም ስክሪን ሊሆን ይችላል: እንደገና ያንሱ",
        Light.AMBER,
    ),
    MORPH_SUSPECTED(
        "Chip photo may blend two faces (morph): examine closely",
        "የቺፑ ፎቶ የሁለት ሰዎች ፊት ቅልቅል ሊሆን ይችላል: በጥንቃቄ ይመርምሩ",
        Light.AMBER,
    ),
    FACE_NOT_FOUND(
        "A face could not be found in one of the images: capture again",
        "ከምስሎቹ በአንዱ ፊት አልተገኘም: እንደገና ያንሱ",
        Light.AMBER,
    ),
    COMPARISON_UNAVAILABLE(
        "A required face comparison is unavailable: retry or refer for review",
        "የሚያስፈልገው የፊት ንጽጽር አልተገኘም: እንደገና ይሞክሩ ወይም ለግምገማ ያስተላልፉ",
        Light.AMBER,
    ),
    NO_TRUSTED_REFERENCE(
        "No trusted reference photo: face matching alone cannot rule out a photo swap",
        "የታመነ ማመሳከሪያ ፎቶ የለም: የፎቶ መቀየርን በፊት ማዛመድ ብቻ ማረጋገጥ አይቻልም",
        Light.AMBER,
    ),
}

enum class OverrideReason(val en: String, val am: String) {
    DOCUMENT_INSPECTED("Document inspected manually", "ሰነዱ በእጅ ተመርምሯል"),
    IDENTITY_CONFIRMED("Identity confirmed with other evidence", "ማንነቱ በሌላ ማስረጃ ተረጋግጧል"),
    SUPERVISOR_APPROVED("Supervisor approved", "ተቆጣጣሪ አጽድቋል"),
    CAPTURE_PROBLEM("Equipment or capture problem", "የመሳሪያ ወይም የምስል ችግር"),
    OFFICER_CONCERN("Officer concern not shown by the check", "ምርመራው ያላሳየው የባለሥልጣኑ ስጋት"),
}
