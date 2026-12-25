import type {
  CheckKind,
  ChipCloneStatus,
  ChipSignatureStatus,
  CloneStatus,
  CreateCheck,
  Light,
  ResultStatus,
  TrustStatus,
} from '@photo-check/contracts';
import type { checkResultsInPhotoCheck, checksInPhotoCheck } from '@/db/schema';
import type { CheckReferences, ModelRefs } from '../orm/find-check-references';

const TRUST_BY_SIGNATURE: Record<ChipSignatureStatus, TrustStatus> = {
  verified: 'verified',
  'signed-unanchored': 'unverified',
  unverifiable: 'unverified',
  failed: 'failed',
  'not-read': 'not_checked',
};

const CLONE_STATUS: Record<ChipCloneStatus, CloneStatus> = {
  passed: 'passed',
  failed: 'failed',
  'not-supported': 'unsupported',
  'not-checked': 'not_checked',
};

const STATUS_BY_LIGHT: Record<Light, ResultStatus> = {
  green: 'passed',
  red: 'failed',
  amber: 'unavailable',
  grey: 'not_checked',
};

type ResultSpec = {
  kind: CheckKind;
  status: ResultStatus;
  model: keyof ModelRefs;
  required: boolean;
  codes: readonly string[];
};

function livenessStatus(record: CreateCheck): ResultStatus {
  if (record.reasonCodes.includes('LIVENESS_FAILED')) {
    return 'failed';
  }
  return record.scores.liveness === null ? 'unavailable' : 'passed';
}

function resultSpecs(record: CreateCheck): ResultSpec[] {
  const { lights } = record;
  const faceMatch = (kind: CheckKind, light: Light, codes: string[]) =>
    ({
      kind,
      status: STATUS_BY_LIGHT[light],
      model: 'faceMatch',
      required: true,
      codes,
    }) as const;
  return [
    faceMatch('printed_reference', lights.printedVsChip, [
      'PRINTED_MATCHES_CHIP',
      'PRINTED_MISMATCH_CHIP',
    ]),
    faceMatch('reference_live', lights.chipVsLive, [
      'LIVE_MATCHES_CHIP',
      'LIVE_MISMATCH_CHIP',
    ]),
    faceMatch('printed_live', lights.printedVsLive, [
      'PRINTED_MATCHES_LIVE',
      'PRINTED_MISMATCH_LIVE',
    ]),
    {
      kind: 'liveness',
      status: livenessStatus(record),
      model: 'liveness',
      required: true,
      codes: ['LIVENESS_FAILED'],
    },
    {
      kind: 'morph',
      status:
        lights.morph === 'amber' ? 'failed' : STATUS_BY_LIGHT[lights.morph],
      model: 'morph',
      required: false,
      codes: ['MORPH_SUSPECTED'],
    },
  ];
}

function reasonFor(spec: ResultSpec, reasonCodes: readonly string[]) {
  const code = reasonCodes.find((reason) => spec.codes.includes(reason));
  if (code) {
    return code;
  }
  if (spec.status === 'unavailable' && spec.model === 'faceMatch') {
    return 'COMPARISON_UNAVAILABLE';
  }
  return null;
}

export function toResultRows(
  record: CreateCheck,
  refs: CheckReferences,
  checkId: string,
): (typeof checkResultsInPhotoCheck.$inferInsert)[] {
  return resultSpecs(record).map((spec) => ({
    checkId,
    checkKind: spec.kind,
    requiredByPolicy: spec.required,
    status: spec.status,
    reasonCode: reasonFor(spec, record.reasonCodes),
    modelVersionId:
      spec.status === 'not_checked'
        ? null
        : (refs.models[spec.model]?.id ?? null),
  }));
}

export function startedAtOf(record: CreateCheck) {
  return (
    record.startedAt ??
    new Date(Date.parse(record.capturedAt) - record.durationMs).toISOString()
  );
}

export function toCheckRow(
  record: CreateCheck,
  refs: CheckReferences,
  requestSha256: string,
): typeof checksInPhotoCheck.$inferInsert {
  const startedAt = startedAtOf(record);
  const chipRead = record.signature !== 'not-read';
  const simulated = Object.values(refs.models).some(
    (model) => model?.simulated,
  );
  return {
    clientId: record.clientId,
    requestSha256,
    deviceId: record.deviceId,
    operatorId: refs.operatorId,
    mode: simulated ? 'demonstration' : 'pilot',
    simulated,
    startedAt,
    resultAt: new Date(Date.parse(startedAt) + record.durationMs).toISOString(),
    durationMs: record.durationMs,
    attemptStatus: 'completed',
    referenceType: chipRead ? 'chip' : 'none',
    referenceTrust: TRUST_BY_SIGNATURE[record.signature],
    chipReadStatus: chipRead ? 'read' : 'unavailable',
    chipSignatureStatus:
      record.signature === 'unverifiable'
        ? 'not_checked'
        : TRUST_BY_SIGNATURE[record.signature],
    chipCloneStatus: CLONE_STATUS[record.clone],
    advisory: record.verdict,
    morphMode: record.morphMode,
    policyVersionId: refs.policyVersionId,
    trustStoreVersionId: chipRead ? refs.trustStoreVersionId : null,
  };
}
