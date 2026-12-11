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
      'MRZ scan with on-device OCR and ICAO check digits, typed entry as fallback',
      'Chip reading over NFC (PACE or BAC) on Android, with passive authentication',
      'Face match and liveness on open engines running on our own server',
      'Advisory rules and plain-language reasons, shared and tested',
      'Officer decision with a required override reason',
      'Image-free, hash-chained audit log with device sync',
      'Supervisor console: checks, devices, users, approvals, CSV export',
    ],
  },
  {
    title: 'Running, not yet evaluated',
    tone: 'review',
    items: [
      'Face engine accuracy on genuine and altered specimens',
      'Thresholds: placeholders until calibrated',
      'Anti-clone chip response: detected, not yet verified',
      'Amharic interface text: draft, awaiting native review',
    ],
  },
  {
    title: 'Not checked yet',
    tone: 'none',
    items: [
      'Morph detection: no approved model, reported as not checked',
      'Issuer trust store: empty, so a signature cannot be anchored to a country',
    ],
  },
  {
    title: 'A pilot needs',
    tone: 'none',
    items: [
      'Genuine and altered specimens from TOPPAN',
      "Ethiopia's issuer certificates for the trust store",
      'Evaluated engines and calibrated, frozen thresholds',
      'Officer sign-in, device management and approved security controls',
      'A test protocol agreed before testing',
    ],
  },
];

export const STAGES = [
  {
    label: 'A',
    title: 'Working prototype',
    text: 'Real chip reads and open face engines on specimen passports, with placeholder thresholds. This is where PassGuard is today.',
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
