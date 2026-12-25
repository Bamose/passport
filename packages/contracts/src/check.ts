import { z } from 'zod';

import { overrideReasonCodeSchema } from './override-reasons';
import { faceScoresSchema } from './verify';

export const chipSignatureStatusSchema = z.enum([
  'verified',
  'signed-unanchored',
  'unverifiable',
  'failed',
  'not-read',
]);

export const chipCloneStatusSchema = z.enum([
  'passed',
  'failed',
  'not-supported',
  'not-checked',
]);

export const trustAnchorSchema = z.enum([
  'chip-verified',
  'chip-unanchored',
  'issuer-record',
  'none',
]);

export const lightSchema = z.enum(['green', 'amber', 'red', 'grey']);

export const checkLightsSchema = z.object({
  signature: lightSchema,
  clone: lightSchema,
  printedVsChip: lightSchema,
  chipVsLive: lightSchema,
  printedVsLive: lightSchema,
  morph: lightSchema,
});

export const verdictSchema = z.enum(['clear', 'review']);

export const officerDecisionSchema = z.enum(['admit', 'refer']);

export const morphModeSchema = z.enum(['off', 'silent', 'advisory']);

export const checkFieldsSchema = z.object({
  clientId: z.uuid(),
  deviceId: z.uuid(),
  startedAt: z.iso.datetime().optional(),
  capturedAt: z.iso.datetime(),
  documentRef: z.string().length(64),
  issuingState: z.string().length(3),
  trustAnchor: trustAnchorSchema,
  signature: chipSignatureStatusSchema,
  clone: chipCloneStatusSchema,
  scores: faceScoresSchema,
  lights: checkLightsSchema,
  reasonCodes: z.array(z.string()),
  morphMode: morphModeSchema,
  verdict: verdictSchema,
  decision: officerDecisionSchema,
  overrideReasonCode: overrideReasonCodeSchema.nullable().optional(),
  durationMs: z.number().int().nonnegative(),
  engineVersion: z.string(),
  prevHash: z.string().length(64).nullable(),
  hash: z.string().length(64),
});

export type ChipSignatureStatus = z.infer<typeof chipSignatureStatusSchema>;
export type ChipCloneStatus = z.infer<typeof chipCloneStatusSchema>;
export type TrustAnchor = z.infer<typeof trustAnchorSchema>;
export type Light = z.infer<typeof lightSchema>;
export type CheckLights = z.infer<typeof checkLightsSchema>;
export type Verdict = z.infer<typeof verdictSchema>;
export type OfficerDecision = z.infer<typeof officerDecisionSchema>;
export type MorphMode = z.infer<typeof morphModeSchema>;
export type CreateCheck = z.infer<typeof checkFieldsSchema>;

export function needsOverrideReason(
  verdict: Verdict,
  decision: OfficerDecision,
) {
  return (verdict === 'clear') !== (decision === 'admit');
}
