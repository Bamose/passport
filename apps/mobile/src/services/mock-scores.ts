import type { FaceScores } from '@photo-check/contracts';
import type { MockScenario } from '@/services/settings-storage';

export const mockScores: Record<MockScenario, FaceScores> = {
  genuine: {
    printedVsChip: 0.81,
    chipVsLive: 0.78,
    printedVsLive: 0.74,
    liveness: 0.97,
    morphDifferential: 0.12,
    morphSingle: 0.2,
  },
  'photo-swap': {
    printedVsChip: 0.08,
    chipVsLive: 0.11,
    printedVsLive: 0.79,
    liveness: 0.96,
    morphDifferential: 0.15,
    morphSingle: 0.18,
  },
  impostor: {
    printedVsChip: 0.83,
    chipVsLive: 0.21,
    printedVsLive: 0.19,
    liveness: 0.95,
    morphDifferential: 0.3,
    morphSingle: 0.22,
  },
  morph: {
    printedVsChip: 0.86,
    chipVsLive: 0.57,
    printedVsLive: 0.55,
    liveness: 0.96,
    morphDifferential: 0.82,
    morphSingle: 0.61,
  },
  'tampered-chip': {
    printedVsChip: 0.12,
    chipVsLive: 0.1,
    printedVsLive: 0.77,
    liveness: 0.97,
    morphDifferential: 0.2,
    morphSingle: 0.25,
  },
  'no-chip': {
    printedVsChip: null,
    chipVsLive: null,
    printedVsLive: 0.76,
    liveness: 0.96,
    morphDifferential: null,
    morphSingle: null,
  },
};
