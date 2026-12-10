import type { VerifyRequest, VerifyResponse } from '@photo-check/contracts';
import { pseudoScore } from './pseudo-score';

export const MOCK_ENGINE_VERSION = 'mock-0.1.0';
const SAMPLE = 512;

function pair(a: string, b: string, low: number, high: number) {
  return pseudoScore(a.slice(0, SAMPLE) + b.slice(0, SAMPLE), low, high);
}

export function mockScore(request: VerifyRequest): Promise<VerifyResponse> {
  const startedAt = performance.now();
  const chip = request.chipPortrait?.base64 ?? null;
  const page = request.pagePhoto.base64;
  const live = request.livePhoto.base64;

  return Promise.resolve({
    scores: {
      printedVsChip: chip ? pair(chip, page, 0.55, 0.9) : null,
      chipVsLive: chip ? pair(chip, live, 0.55, 0.9) : null,
      printedVsLive: pair(page, live, 0.5, 0.85),
      liveness: pseudoScore(live.slice(0, SAMPLE), 0.8, 0.99),
      morphDifferential: chip
        ? pseudoScore(live.slice(-SAMPLE), 0.05, 0.35)
        : null,
      morphSingle: chip ? pseudoScore(chip.slice(-SAMPLE), 0.05, 0.35) : null,
    },
    chipPortraitJpeg:
      request.chipPortrait?.mimeType === 'image/jpeg' ? chip : null,
    engine: { version: MOCK_ENGINE_VERSION, mode: 'mock' },
    timingsMs: { total: Math.round(performance.now() - startedAt) },
  });
}
