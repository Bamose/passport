import type { CheckLights, TrustAnchor } from '@photo-check/contracts';

export const lightLabels: Record<keyof CheckLights, string> = {
  signature: 'Chip signature',
  clone: 'Chip clone check',
  printedVsChip: 'Printed photo ↔ chip',
  chipVsLive: 'Traveller ↔ chip',
  printedVsLive: 'Printed photo ↔ traveller',
  morph: 'Morph check',
};

export const amLightLabels: Record<keyof CheckLights, string> = {
  signature: 'የቺፕ ፊርማ',
  clone: 'የቺፕ ቅጂ ምርመራ',
  printedVsChip: 'የታተመ ፎቶ ↔ ቺፕ',
  chipVsLive: 'ተጓዥ ↔ ቺፕ',
  printedVsLive: 'የታተመ ፎቶ ↔ ተጓዥ',
  morph: 'የተቀላቀለ ፎቶ ምርመራ',
};

export const lightKeys = Object.keys(lightLabels) as (keyof CheckLights)[];

export const anchorLabels: Record<TrustAnchor, string> = {
  'chip-verified': 'Chip (signature verified)',
  'chip-unanchored': 'Chip (issuer certificate missing)',
  'issuer-record': 'Issuer enrolment record',
  none: 'None — no trusted reference',
};
