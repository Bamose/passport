import {
  IconArrowsLeftRight,
  IconCertificate,
  IconFaceId,
  IconFileCertificate,
  IconId,
  IconListCheck,
  IconNfc,
  IconPhoto,
  IconUserCheck,
} from '@tabler/icons-react';

type Tile = { icon: typeof IconId; label: string; tone?: 'review' };

export type Chapter = {
  title: string;
  sub: string;
  heading: string;
  text: string;
  catches: string;
  tiles: [Tile, Tile, Tile];
};

export const CHAPTERS: Chapter[] = [
  {
    title: 'Read the passport',
    sub: 'Data page and chip',
    heading: 'Start with the document.',
    text: 'The officer scans the MRZ at the foot of the data page, which unlocks the chip over NFC. PassGuard reads the chip portrait and checks the issuer signature on the phone.',
    catches:
      'Catches edited chip data once issuer certificates are loaded. Until then, the chip is read but not anchored to a country, and the advisory says so.',
    tiles: [
      { icon: IconId, label: 'Data page' },
      { icon: IconNfc, label: 'Chip portrait' },
      { icon: IconCertificate, label: 'Issuer trust', tone: 'review' },
    ],
  },
  {
    title: 'Compare the portraits',
    sub: 'Printed photo and chip',
    heading: 'Look for differences between the photos.',
    text: 'PassGuard finds the printed portrait on the data page and compares it with the portrait the issuer signed into the chip.',
    catches:
      'Catches a photo swap. A separate alteration check is planned, because some edits keep the face similar.',
    tiles: [
      { icon: IconPhoto, label: 'Printed photo' },
      { icon: IconArrowsLeftRight, label: 'Face comparison' },
      { icon: IconNfc, label: 'Chip portrait' },
    ],
  },
  {
    title: 'Check the traveller',
    sub: 'Live face and liveness',
    heading: 'Bring the person into the check.',
    text: 'A guided capture of the traveller is compared with the chip portrait, with a liveness check alongside to spot a photo or screen held up to the camera.',
    catches:
      'Catches an impostor carrying a genuine passport. A face match cannot rule out a morph, so morph detection is reported as not checked.',
    tiles: [
      { icon: IconNfc, label: 'Chip portrait' },
      { icon: IconArrowsLeftRight, label: 'Face comparison' },
      { icon: IconFaceId, label: 'Live face' },
    ],
  },
  {
    title: 'Review the evidence',
    sub: 'Advisory and officer action',
    heading: 'Give the officer a reason, not a verdict.',
    text: 'Every check becomes a light with a plain reason, and the lights become one advisory: clear or review. The officer records the decision, and a supervisor can inspect the record.',
    catches:
      'Catches gaps. Missing or unavailable evidence turns amber, never a silent pass. Overriding the advisory needs a reason.',
    tiles: [
      { icon: IconListCheck, label: 'Check outcomes' },
      { icon: IconUserCheck, label: 'Officer decision' },
      { icon: IconFileCertificate, label: 'Audit record' },
    ],
  },
];
