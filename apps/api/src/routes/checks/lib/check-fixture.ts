import { createHash, randomUUID } from 'node:crypto';
import {
  type ChipSignatureStatus,
  type CreateCheck,
  evaluateCheck,
  type FaceScores,
  needsOverrideReason,
  type OfficerDecision,
} from '@photo-check/contracts';

export const MATCHING_SCORES: FaceScores = {
  printedVsChip: 0.9,
  chipVsLive: 0.9,
  printedVsLive: 0.9,
  liveness: 0.9,
  morphDifferential: 0.1,
  morphSingle: 0.1,
};

type FixtureInput = {
  deviceId: string;
  prevHash?: string | null;
  decision?: OfficerDecision;
  signature?: ChipSignatureStatus;
  scores?: FaceScores;
  engineVersion?: string;
};

export function makeCheckRecord({
  deviceId,
  prevHash = null,
  decision = 'admit',
  signature = 'verified',
  scores = MATCHING_SCORES,
  engineVersion = 'mock-0.1.0',
}: FixtureInput): CreateCheck {
  const evaluation = evaluateCheck({
    signature,
    clone: 'passed',
    scores,
    morphMode: 'advisory',
  });
  const capturedAt = new Date().toISOString();
  const rest = {
    clientId: randomUUID(),
    deviceId,
    startedAt: new Date(Date.now() - 4200).toISOString(),
    capturedAt,
    documentRef: createHash('sha256').update(randomUUID()).digest('hex'),
    issuingState: 'ETH',
    trustAnchor: evaluation.trustAnchor,
    signature,
    clone: 'passed' as const,
    scores,
    lights: evaluation.lights,
    reasonCodes: evaluation.reasonCodes,
    morphMode: 'advisory' as const,
    verdict: evaluation.verdict,
    decision,
    overrideReasonCode: needsOverrideReason(evaluation.verdict, decision)
      ? ('OFFICER_CONCERN' as const)
      : null,
    durationMs: 3900,
    engineVersion,
  };
  const hash = createHash('sha256')
    .update(JSON.stringify({ prevHash, rest }))
    .digest('hex');
  return { ...rest, prevHash, hash };
}
