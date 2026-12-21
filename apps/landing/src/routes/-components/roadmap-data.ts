import {
  IconClockHour4,
  IconShieldX,
  IconTargetArrow,
} from '@tabler/icons-react';
import type { SignalTone } from '@/components/signal';

export const ROADMAP: {
  label: string;
  title: string;
  tone: SignalTone;
  items: string[];
}[] = [
  {
    label: 'Prototype',
    title: 'Working today',
    tone: 'clear',
    items: [
      'MRZ scan with on-device OCR and check digits',
      'Chip reading over NFC with PACE or BAC',
      'YuNet detection, SFace matching, MiniFASNetV2 liveness',
      'Advisory reasons and required override reasons',
      'Image-free, hash-chained audit with device sync',
      'Supervisor console with devices, roles and approvals',
    ],
  },
  {
    label: 'Testing pending',
    title: 'Running, to measure',
    tone: 'review',
    items: [
      'Matching and liveness accuracy on specimens',
      'Capture quality and NFC reliability',
      'End-to-end timing and false alarms',
      'Thresholds, placeholders until calibrated',
      'Amharic interface text, awaiting native review',
    ],
  },
  {
    label: 'In development',
    title: 'Checks to complete',
    tone: 'none',
    items: [
      'Approved issuer certificates for the trust store',
      'Comparison-based morph detection',
      'Separate image alteration assessment',
      'Independent evaluation and deployment approval',
    ],
  },
];

export const MEASURES = [
  {
    icon: IconClockHour4,
    title: 'Check duration',
    text: 'From the first capture attempt to the advisory, including retries.',
  },
  {
    icon: IconTargetArrow,
    title: 'Altered specimens referred',
    text: 'Measured separately for swaps, alterations and morphs.',
  },
  {
    icon: IconShieldX,
    title: 'False alarms on genuine specimens',
    text: 'With capture failures and incomplete checks reported on their own.',
  },
];
