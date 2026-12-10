import assert from 'node:assert/strict';
import test from 'node:test';

import {
  type CreateCheck,
  createCheckSchema,
  evaluateCheck,
  type OfficerDecision,
} from './index';

const HEX = 'a'.repeat(64);

function makeRecord(decision: OfficerDecision = 'admit'): CreateCheck {
  const input = {
    signature: 'verified' as const,
    clone: 'passed' as const,
    morphMode: 'advisory' as const,
    scores: {
      printedVsChip: 0.9,
      chipVsLive: 0.9,
      printedVsLive: 0.9,
      liveness: 0.9,
      morphDifferential: 0.1,
      morphSingle: 0.1,
    },
  };
  return {
    ...input,
    ...evaluateCheck(input),
    clientId: crypto.randomUUID(),
    deviceId: crypto.randomUUID(),
    capturedAt: new Date().toISOString(),
    documentRef: HEX,
    issuingState: 'ETH',
    decision,
    overrideReasonCode: decision === 'refer' ? 'OFFICER_CONCERN' : null,
    durationMs: 3900,
    engineVersion: 'mock-0.1.0',
    prevHash: null,
    hash: HEX,
  };
}

function issuePaths(record: CreateCheck) {
  const result = createCheckSchema.safeParse(record);
  return result.success ? [] : result.error.issues.map((i) => i.path.join());
}

test('a record evaluated under the current policy is valid', () => {
  assert.deepEqual(issuePaths(makeRecord()), []);
  assert.deepEqual(issuePaths(makeRecord('refer')), []);
});

test('a tampered advisory is rejected', () => {
  const record = makeRecord();
  assert.deepEqual(issuePaths({ ...record, signature: 'not-read' }), [
    'verdict',
  ]);
  assert.deepEqual(
    issuePaths({ ...record, lights: { ...record.lights, clone: 'red' } }),
    ['verdict'],
  );
});

test('an override needs a reason and only an override may have one', () => {
  assert.deepEqual(
    issuePaths({ ...makeRecord('refer'), overrideReasonCode: null }),
    ['overrideReasonCode'],
  );
  assert.deepEqual(
    issuePaths({ ...makeRecord(), overrideReasonCode: 'SUPERVISOR_APPROVED' }),
    ['overrideReasonCode'],
  );
});
