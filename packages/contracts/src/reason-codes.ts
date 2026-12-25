import type { Light } from './check';

type ReasonDefinition = {
  en: string;
  am: string;
  tone: Exclude<Light, 'grey'>;
};

export const reasonCodes = {
  CHIP_SIGNATURE_VERIFIED: {
    en: 'Chip signature verified against the issuing country certificate',
    am: 'የቺፑ ፊርማ በአውጪው ሀገር ሰርተፍኬት ተረጋግጧል',
    tone: 'green',
  },
  CHIP_SIGNED_UNANCHORED: {
    en: 'Chip data is signed, but the issuing country certificate is not in the trust store',
    am: 'የቺፑ መረጃ ተፈርሟል፤ ነገር ግን የአውጪው ሀገር ሰርተፍኬት አልተገኘም',
    tone: 'amber',
  },
  CHIP_SIGNATURE_UNVERIFIABLE: {
    en: 'Chip was read, but its signature could not be checked on this device',
    am: 'ቺፑ ተነቧል፤ ነገር ግን ፊርማውን በዚህ መሣሪያ ማረጋገጥ አልተቻለም',
    tone: 'amber',
  },
  CHIP_SIGNATURE_FAILED: {
    en: 'Chip data does not match its signature — possible tampering',
    am: 'የቺፑ መረጃ ከፊርማው ጋር አይዛመድም — ተቀይሮ ሊሆን ይችላል',
    tone: 'red',
  },
  CHIP_CLONE_FAILED: {
    en: 'Chip failed the anti-cloning check — possible cloned chip',
    am: 'ቺፑ የቅጂ ምርመራውን አላለፈም — የተቀዳ ቺፕ ሊሆን ይችላል',
    tone: 'red',
  },
  PRINTED_MATCHES_CHIP: {
    en: 'Printed photo matches the chip photo',
    am: 'የታተመው ፎቶ ከቺፑ ፎቶ ጋር ይመሳሰላል',
    tone: 'green',
  },
  PRINTED_MISMATCH_CHIP: {
    en: 'Printed photo does not match the chip photo — possible photo swap',
    am: 'የታተመው ፎቶ ከቺፑ ፎቶ ጋር አይመሳሰልም — ፎቶ ተቀይሮ ሊሆን ይችላል',
    tone: 'red',
  },
  LIVE_MATCHES_CHIP: {
    en: 'Traveller matches the chip photo',
    am: 'ተጓዡ ከቺፑ ፎቶ ጋር ይመሳሰላል',
    tone: 'green',
  },
  LIVE_MISMATCH_CHIP: {
    en: 'Traveller does not match the chip photo — possible impostor',
    am: 'ተጓዡ ከቺፑ ፎቶ ጋር አይመሳሰልም — ሌላ ሰው ሊሆን ይችላል',
    tone: 'red',
  },
  PRINTED_MATCHES_LIVE: {
    en: 'Printed photo matches the traveller',
    am: 'የታተመው ፎቶ ከተጓዡ ጋር ይመሳሰላል',
    tone: 'green',
  },
  PRINTED_MISMATCH_LIVE: {
    en: 'Printed photo does not match the traveller',
    am: 'የታተመው ፎቶ ከተጓዡ ጋር አይመሳሰልም',
    tone: 'red',
  },
  LIVENESS_FAILED: {
    en: 'Live capture may be a photo or a screen — capture again',
    am: 'የቀጥታ ምስሉ ፎቶ ወይም ስክሪን ሊሆን ይችላል — እንደገና ያንሱ',
    tone: 'amber',
  },
  MORPH_SUSPECTED: {
    en: 'Chip photo may blend two faces (morph) — examine closely',
    am: 'የቺፑ ፎቶ የሁለት ሰዎች ፊት ቅልቅል ሊሆን ይችላል — በጥንቃቄ ይመርምሩ',
    tone: 'amber',
  },
  FACE_NOT_FOUND: {
    en: 'A face could not be found in one of the images — capture again',
    am: 'ከምስሎቹ በአንዱ ፊት አልተገኘም — እንደገና ያንሱ',
    tone: 'amber',
  },
  COMPARISON_UNAVAILABLE: {
    en: 'A required face comparison is unavailable — retry or refer for review',
    am: 'የሚያስፈልገው የፊት ንጽጽር አልተገኘም — እንደገና ይሞክሩ ወይም ለግምገማ ያስተላልፉ',
    tone: 'amber',
  },
  NO_TRUSTED_REFERENCE: {
    en: 'No trusted reference photo — face matching alone cannot rule out a photo swap',
    am: 'የታመነ ማመሳከሪያ ፎቶ የለም — የፎቶ መቀየርን በፊት ማዛመድ ብቻ ማረጋገጥ አይቻልም',
    tone: 'amber',
  },
} as const satisfies Record<string, ReasonDefinition>;

export type ReasonCode = keyof typeof reasonCodes;

export function describeReason(code: string): ReasonDefinition | null {
  return code in reasonCodes ? reasonCodes[code as ReasonCode] : null;
}
