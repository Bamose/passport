import type { SignalTone } from '@/components/signal';
import type { FaceVariant } from '@/components/specimen-face';

type Result = { tone: SignalTone; value: string };

export type DemoCase = {
  name: string;
  desc: string;
  faces: { print: FaceVariant; chip: FaceVariant | null; live: FaceVariant };
  altered?: boolean;
  print: Result;
  live: Result;
  reason: string;
};

const MATCH: Result = { tone: 'clear', value: 'Match' };
const DIFFERS: Result = { tone: 'fail', value: 'Differs' };
const NO_REFERENCE: Result = { tone: 'none', value: 'No reference' };

export const DEMO_CASES: DemoCase[] = [
  {
    name: 'Genuine specimen',
    desc: 'A fictional document with no photo mismatch.',
    faces: { print: 'a', chip: 'a', live: 'a' },
    print: MATCH,
    live: MATCH,
    reason:
      'Portraits match. The issuer certificate is not loaded, so the chip is not anchored to a country yet.',
  },
  {
    name: 'Swapped photo',
    desc: 'The printed portrait was replaced after issue.',
    faces: { print: 'b', chip: 'a', live: 'a' },
    print: DIFFERS,
    live: MATCH,
    reason:
      'The printed photo differs from the portrait signed into the chip. Inspect the data page.',
  },
  {
    name: 'Altered photo',
    desc: 'The printed portrait was edited, not replaced.',
    faces: { print: 'a', chip: 'a', live: 'a' },
    altered: true,
    print: { tone: 'review', value: 'Inconclusive' },
    live: MATCH,
    reason:
      'The printed portrait still resembles the chip. A dedicated alteration check is not built yet, so inspect the page by eye.',
  },
  {
    name: 'Impostor',
    desc: 'A genuine passport carried by a lookalike.',
    faces: { print: 'a', chip: 'a', live: 'b' },
    print: MATCH,
    live: DIFFERS,
    reason:
      'The traveller at the desk differs from the chip portrait. Consider secondary inspection.',
  },
  {
    name: 'Face morph',
    desc: 'Two faces blended into one photo at application.',
    faces: { print: 'morph', chip: 'morph', live: 'a' },
    print: MATCH,
    live: MATCH,
    reason:
      'Both comparisons match, which a morph can do. Morph detection has no approved model yet, so it is reported as not checked.',
  },
  {
    name: 'Unreadable chip',
    desc: 'The chip is damaged or missing.',
    faces: { print: 'a', chip: null, live: 'a' },
    print: NO_REFERENCE,
    live: NO_REFERENCE,
    reason:
      'No trusted reference. A printed photo that matches its holder proves nothing about a swap, so PassGuard says so instead of guessing.',
  },
];

export const DEMO_STAGES = ['Start', 'Document', 'Portraits', 'Review'];

export const STAGE_GUIDANCE = [
  'Choose a case, then read the fictional document.',
  'The MRZ unlocked the chip. Next, compare the printed photo with the chip portrait.',
  'Portraits compared. Capture the traveller to complete the check.',
];

export const NEXT_LABELS = [
  'Read document',
  'Compare portraits',
  'Check traveller',
];

const WAITING: Result = { tone: 'none', value: 'Waiting' };

export function demoChecks(item: DemoCase, stage: number) {
  const chipRead: Result = item.faces.chip
    ? { tone: 'review', value: 'Trust not loaded' }
    : { tone: 'fail', value: 'Not readable' };
  return [
    {
      label: 'Chip and issuer signature',
      ...(stage >= 1 ? chipRead : WAITING),
    },
    { label: 'Printed photo vs chip', ...(stage >= 2 ? item.print : WAITING) },
    { label: 'Traveller vs chip', ...(stage >= 3 ? item.live : WAITING) },
    {
      label: 'Liveness',
      ...(stage >= 3 ? { tone: 'clear' as const, value: 'Live' } : WAITING),
    },
    {
      label: 'Morph and alteration',
      ...(stage >= 3
        ? { tone: 'none' as const, value: 'Not checked' }
        : WAITING),
    },
  ];
}

export const OVERRIDE_REASONS = [
  'Document inspected manually',
  'Identity confirmed with other evidence',
  'Supervisor approved',
  'Equipment or capture problem',
];
