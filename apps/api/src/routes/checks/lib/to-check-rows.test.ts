import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import type { CheckReferences } from '../orm/find-check-references';
import { makeCheckRecord } from './check-fixture';
import { toCheckRow, toResultRows } from './to-check-rows';

const model = (simulated: boolean) => ({ id: randomUUID(), simulated });
const refs: CheckReferences = {
  operatorId: randomUUID(),
  policyVersionId: randomUUID(),
  trustStoreVersionId: randomUUID(),
  models: { faceMatch: model(true), liveness: model(true), morph: model(true) },
};

test('a chip check with a simulated engine is a demonstration', () => {
  const record = makeCheckRecord({ deviceId: randomUUID() });
  const row = toCheckRow(record, refs, 'f'.repeat(64));
  assert.equal(row.mode, 'demonstration');
  assert.equal(row.simulated, true);
  assert.equal(row.referenceType, 'chip');
  assert.equal(row.referenceTrust, 'verified');
  assert.equal(row.trustStoreVersionId, refs.trustStoreVersionId);
  assert.equal(row.advisory, 'clear');
});

test('without a chip the reference is none and chip legs are not checked', () => {
  const record = makeCheckRecord({
    deviceId: randomUUID(),
    signature: 'not-read',
    decision: 'refer',
  });
  const row = toCheckRow(record, refs, 'f'.repeat(64));
  assert.equal(row.referenceType, 'none');
  assert.equal(row.chipReadStatus, 'unavailable');
  assert.equal(row.trustStoreVersionId, null);
  const results = toResultRows(record, refs, randomUUID());
  const byKind = Object.fromEntries(results.map((r) => [r.checkKind, r]));
  assert.equal(byKind.printed_reference?.status, 'not_checked');
  assert.equal(byKind.printed_reference?.modelVersionId, null);
  assert.equal(byKind.printed_live?.status, 'passed');
  assert.equal(byKind.printed_live?.reasonCode, 'PRINTED_MATCHES_LIVE');
});

test('a missing comparison is unavailable, never a pass', () => {
  const record = makeCheckRecord({
    deviceId: randomUUID(),
    decision: 'refer',
    scores: {
      printedVsChip: null,
      chipVsLive: 0.9,
      printedVsLive: 0.9,
      liveness: 0.9,
      morphDifferential: 0.9,
      morphSingle: null,
    },
  });
  const results = toResultRows(record, refs, randomUUID());
  const byKind = Object.fromEntries(results.map((r) => [r.checkKind, r]));
  assert.equal(byKind.printed_reference?.status, 'unavailable');
  assert.equal(byKind.printed_reference?.reasonCode, 'COMPARISON_UNAVAILABLE');
  assert.equal(byKind.morph?.status, 'failed');
  assert.equal(byKind.morph?.reasonCode, 'MORPH_SUSPECTED');
});

test('an unverifiable signature is stored as read but not checked', () => {
  const record = makeCheckRecord({
    deviceId: randomUUID(),
    signature: 'unverifiable',
    decision: 'refer',
  });
  const row = toCheckRow(record, refs, 'f'.repeat(64));
  assert.equal(row.chipReadStatus, 'read');
  assert.equal(row.chipSignatureStatus, 'not_checked');
  assert.equal(row.referenceTrust, 'unverified');
});
