import {
  type VerifyRequest,
  type VerifyResponse,
  verifyResponseSchema,
} from '@photo-check/contracts';
import { env } from '@/lib/env';
import { postJson } from '@/services/api-request';
import { mockScores } from '@/services/mock-scores';
import type { MockScenario } from '@/services/settings-storage';

const MOCK_DELAY_MS = 700;

export async function verifyFaces(
  payload: VerifyRequest,
  scenario: MockScenario,
): Promise<VerifyResponse> {
  if (env.mockHardware) {
    if (!env.demoAllowed) {
      throw new Error('Simulated scoring is disabled in pilot mode.');
    }
    await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
    return {
      scores: mockScores[scenario],
      chipPortraitJpeg: null,
      engine: { version: 'mock-0.1.0', mode: 'mock' },
      timingsMs: { total: 640 },
    };
  }

  const response = verifyResponseSchema.parse(
    await postJson('/api/verify', payload),
  );
  if (!env.demoAllowed && response.engine.mode === 'mock') {
    throw new Error(
      'The scoring service is simulated and cannot be used in pilot mode.',
    );
  }
  return response;
}
