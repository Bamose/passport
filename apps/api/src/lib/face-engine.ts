import type { VerifyRequest, VerifyResponse } from '@photo-check/contracts';
import { mockScore } from './face-engine/mock-engine';
import { onnxScore } from './face-engine/onnx-engine';

export const engineMode = () =>
  process.env.FACE_ENGINE === 'mock' ? ('mock' as const) : ('onnx' as const);

export const score = (request: VerifyRequest): Promise<VerifyResponse> =>
  engineMode() === 'mock' ? mockScore(request) : onnxScore(request);
