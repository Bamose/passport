import assert from 'node:assert/strict';
import test from 'node:test';

import type { CheckListItem } from '@photo-check/contracts';

import { buildPilotReport, percentile, pilotReportCsv } from './reporting';

const makeRecord = (overrides: Partial<CheckListItem> = {}): CheckListItem => ({
  id: '00000000-0000-4000-8000-000000000001',
  startedAt: '2026-12-01T00:00:00.000Z',
  receivedAt: '2026-12-01T00:00:01.000Z',
  mode: 'demonstration',
  simulated: true,
  referenceType: 'none',
  referenceTrust: 'not_checked',
  chipSignatureStatus: 'not_checked',
  chipCloneStatus: 'not_checked',
  advisory: 'review',
  outcome: 'refer',
  overridden: false,
  durationMs: 1200,
  engineVersion: 'mock-0.1.0',
  ...overrides,
});

test('report aggregates reference and outcomes with denominators and no record identifiers', () => {
  const records = [
    makeRecord(),
    makeRecord({
      id: '00000000-0000-4000-8000-000000000002',
      referenceType: 'chip',
      referenceTrust: 'verified',
      chipSignatureStatus: 'verified',
      advisory: 'clear',
      outcome: 'admit',
      durationMs: 9000,
    }),
  ];
  const rows = buildPilotReport(records, new Date('2026-12-01T12:00:00Z'));
  const noReference = rows.find(
    (row) => row.measure === 'reference type' && row.category === 'none',
  );
  assert.equal(noReference?.value, 1);
  assert.equal(noReference?.denominator, 2);
  assert.equal(
    rows.find(
      (row) => row.measure === 'start to result' && row.category === 'p95',
    )?.value,
    9,
  );
  const csv = pilotReportCsv(rows);
  for (const secret of [
    '00000000-0000-4000-8000-000000000001',
    '00000000-0000-4000-8000-000000000002',
  ]) {
    assert.ok(!csv.includes(secret));
  }
  assert.ok(csv.includes('ground truth'));
  assert.equal(
    rows.find(
      (row) => row.measure === 'mode' && row.category === 'demonstration',
    )?.value,
    2,
  );
  assert.ok(csv.includes('Prototype only'));
});

test('empty datasets report unavailable timings and never invent error rates', () => {
  const rows = buildPilotReport([], new Date('2026-12-01T12:00:00Z'));
  assert.equal(
    rows.find((row) => row.measure === 'start to result')?.value,
    'Unavailable',
  );
  assert.equal(
    rows.find((row) => row.measure === 'detection and false-alarm rates')
      ?.value,
    'Unavailable',
  );
  assert.equal(percentile([], 0.95), null);
});

test('CSV escapes quotes, commas and spreadsheet formulas', () => {
  const csv = pilotReportCsv([
    { section: 'test', measure: '=1+1', category: 'quoted,"x"', value: 2 },
  ]);
  assert.ok(csv.includes('"\'=1+1"'));
  assert.ok(csv.includes('"quoted,""x"""'));
});
