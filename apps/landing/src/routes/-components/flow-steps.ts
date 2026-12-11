import type { SignalTone } from '@/components/signal';

export type FlowNode = 'print' | 'chip' | 'live';
export type FlowEdge = 'print-chip' | 'chip-live' | 'print-live';

export type FlowStep = {
  title: string;
  text: string;
  catches: string;
  status: { tone: SignalTone; label: string };
  nodes: FlowNode[];
  edges: FlowEdge[];
};

export const FLOW_STEPS: FlowStep[] = [
  {
    title: 'Read the chip',
    text: 'The phone scans the MRZ, the code at the foot of the data page, which unlocks the chip over NFC. PassGuard reads the chip photo and checks the issuer signature (passive authentication).',
    catches:
      'Edited chip data. No chip or an unreadable chip is reported as no trusted reference.',
    status: {
      tone: 'review',
      label: 'Reads on Android, issuer certificates not loaded yet',
    },
    nodes: ['chip'],
    edges: [],
  },
  {
    title: 'Photograph the printed page',
    text: 'The phone captures the data page and finds the printed portrait, then compares it with the chip photo.',
    catches:
      'Photo swap: a printed portrait that differs from the one the issuer signed.',
    status: {
      tone: 'review',
      label: 'Open matching engine running, not yet evaluated',
    },
    nodes: ['print', 'chip'],
    edges: ['print-chip'],
  },
  {
    title: 'Capture the live face',
    text: 'A guided capture of the traveller, compared with the chip photo, with a liveness check and a morph check alongside.',
    catches:
      'Impostors, a photo or screen held up to the camera, and morphed chip photos (advisory only).',
    status: {
      tone: 'review',
      label: 'Face and liveness running, morph not checked yet',
    },
    nodes: ['chip', 'live'],
    edges: ['chip-live'],
  },
  {
    title: 'Read the advisory',
    text: 'Every check becomes a light with a plain reason, and the lights become one advisory: clear or review.',
    catches:
      'Gaps. A missing or unavailable check turns amber, never a silent pass.',
    status: { tone: 'clear', label: 'Advisory rules working today' },
    nodes: ['print', 'chip', 'live'],
    edges: ['print-chip', 'chip-live', 'print-live'],
  },
];
