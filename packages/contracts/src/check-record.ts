import { z } from 'zod';

import { morphModeSchema, officerDecisionSchema, verdictSchema } from './check';

export const checkModeSchema = z.enum(['demonstration', 'pilot']);

export const referenceTypeSchema = z.enum(['chip', 'simulated_record', 'none']);

export const trustStatusSchema = z.enum([
  'verified',
  'unverified',
  'failed',
  'not_checked',
]);

export const cloneStatusSchema = z.enum([
  'passed',
  'failed',
  'unsupported',
  'not_checked',
]);

export const checkKindSchema = z.enum([
  'printed_reference',
  'reference_live',
  'printed_live',
  'quality',
  'liveness',
  'morph',
]);

export const resultStatusSchema = z.enum([
  'passed',
  'failed',
  'unavailable',
  'not_checked',
]);

export const createCheckResponseSchema = z.object({
  id: z.uuid(),
  clientId: z.uuid(),
  sequenceNo: z.number().int().positive(),
  duplicate: z.boolean(),
});

export const checkListItemSchema = z.object({
  id: z.uuid(),
  startedAt: z.iso.datetime(),
  receivedAt: z.iso.datetime(),
  mode: checkModeSchema,
  simulated: z.boolean(),
  referenceType: referenceTypeSchema,
  referenceTrust: trustStatusSchema,
  chipSignatureStatus: trustStatusSchema,
  chipCloneStatus: cloneStatusSchema,
  advisory: verdictSchema,
  outcome: officerDecisionSchema,
  overridden: z.boolean(),
  durationMs: z.number().int().nonnegative(),
  engineVersion: z.string().nullable(),
});

export const checkResultSchema = z.object({
  kind: checkKindSchema,
  requiredByPolicy: z.boolean(),
  status: resultStatusSchema,
  reasonCode: z.string().nullable(),
  modelVersion: z.string().nullable(),
});

export const checkAuditSchema = z.object({
  sequenceNo: z.number().int().positive(),
  eventHash: z.string().length(64),
  previousHash: z.string().length(64).nullable(),
  chainContinuous: z.boolean(),
});

export const checkDetailSchema = checkListItemSchema.extend({
  deviceId: z.uuid(),
  morphMode: morphModeSchema,
  policyVersion: z.string(),
  trustStoreVersion: z.string().nullable(),
  decidedAt: z.iso.datetime(),
  overrideReasonCode: z.string().nullable(),
  results: z.array(checkResultSchema),
  audit: checkAuditSchema.nullable(),
});

export const checkListResponseSchema = z.object({
  items: z.array(checkListItemSchema),
  total: z.number().int().nonnegative(),
});

export const enrollDeviceSchema = z.object({
  deviceId: z.uuid(),
  publicKey: z.base64().max(200).optional(),
});

export const deviceSchema = z.object({
  id: z.uuid(),
  status: z.enum(['pending', 'active', 'suspended', 'revoked']),
  simulated: z.literal(true),
  signedRequests: z.boolean().optional(),
});

export type CheckMode = z.infer<typeof checkModeSchema>;
export type TrustStatus = z.infer<typeof trustStatusSchema>;
export type CloneStatus = z.infer<typeof cloneStatusSchema>;
export type CheckKind = z.infer<typeof checkKindSchema>;
export type ResultStatus = z.infer<typeof resultStatusSchema>;
export type CreateCheckResponse = z.infer<typeof createCheckResponseSchema>;
export type CheckListItem = z.infer<typeof checkListItemSchema>;
export type CheckResult = z.infer<typeof checkResultSchema>;
export type CheckDetail = z.infer<typeof checkDetailSchema>;
export type CheckListResponse = z.infer<typeof checkListResponseSchema>;
export type Device = z.infer<typeof deviceSchema>;
