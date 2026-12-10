import type { SignalTone } from '@/components/signal';

export const STATUS_COLUMNS: {
  title: string;
  tone: SignalTone;
  items: string[];
}[] = [
  {
    title: 'Working today',
    tone: 'clear',
    items: [
      'MRZ parsing with ICAO check digits',
      'Advisory rules and plain-language reasons, shared and tested',
      'Officer decision with a required override reason',
      'Image-free, hash-chained audit log with device sync',
      'Supervisor console and aggregate CSV export',
      'English and Amharic interface (Amharic is a draft)',
    ],
  },
  {
    title: 'Written, not yet validated',
    tone: 'review',
    items: [
      'Chip reading over NFC (PACE or BAC) on Android',
      'Passive authentication of the chip signature',
      'Anti-clone chip response: detected, not yet verified',
    ],
  },
  {
    title: 'Simulated',
    tone: 'review',
    items: [
      'Face matching, liveness and morph scores',
      'Issuer trust store: empty in the demo',
      'Specimen reference lookup: synthetic',
      'Thresholds: placeholders until calibrated',
    ],
  },
  {
    title: 'A pilot needs',
    tone: 'none',
    items: [
      'Genuine and altered specimens from TOPPAN',
      "Ethiopia's issuer certificates for the trust store",
      'Evaluated on-premise engines and calibrated thresholds',
      'Authentication, device management and approved security controls',
      'A test protocol agreed and frozen before testing',
      'Native-speaker review of all Amharic text',
    ],
  },
];

export const STAGES = [
  {
    label: 'A',
    title: 'Demonstration prototype',
    text: 'Walk through every scenario with clearly labelled simulations. This is where Photo Check is today.',
    current: true,
  },
  {
    label: 'B',
    title: 'Specimen pilot candidate',
    text: 'Verified chip specimens with approved trust material and an evaluated face engine.',
    current: false,
  },
  {
    label: 'C',
    title: '12-week controlled pilot',
    text: 'Measure check duration, altered specimen photos detected and false alarms on genuine documents.',
    current: false,
  },
];
