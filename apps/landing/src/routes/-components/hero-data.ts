import type { FaceVariant } from '@/components/specimen-face';

export type HeroPhase = 'mrz' | 'chip' | 'live' | 'compare' | 'advisory';

export const HERO_PHASES: { phase: HeroPhase; ticks: number }[] = [
  { phase: 'mrz', ticks: 9 },
  { phase: 'chip', ticks: 8 },
  { phase: 'live', ticks: 8 },
  { phase: 'compare', ticks: 9 },
  { phase: 'advisory', ticks: 15 },
];

export const PHASE_LABELS: Record<HeroPhase, string> = {
  mrz: 'Reading the MRZ',
  chip: 'Reading the chip over NFC',
  live: 'Capturing the live face',
  compare: 'Comparing portraits',
  advisory: 'Comparison complete',
};

export type HeroScenario = {
  name: string;
  faces: { print: FaceVariant; chip: FaceVariant; live: FaceVariant };
  printMatch: boolean;
  liveMatch: boolean;
};

export const HERO_SCENARIOS: HeroScenario[] = [
  {
    name: 'Photo swap',
    faces: { print: 'b', chip: 'a', live: 'a' },
    printMatch: false,
    liveMatch: true,
  },
  {
    name: 'Impostor',
    faces: { print: 'a', chip: 'a', live: 'b' },
    printMatch: true,
    liveMatch: false,
  },
  {
    name: 'Genuine',
    faces: { print: 'a', chip: 'a', live: 'a' },
    printMatch: true,
    liveMatch: true,
  },
];
