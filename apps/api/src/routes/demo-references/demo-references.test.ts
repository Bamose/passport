import assert from 'node:assert/strict';
import test from 'node:test';

import {
  demoReferenceCompareResponseSchema,
  demoReferenceResponseSchema,
} from '@photo-check/contracts';
import { jsonRequest } from '@/lib/json-request';

process.env.DATABASE_URL = '';
const { createApp } = await import('@/api');
const { env } = await import('@/lib/env');
const app = createApp();

function lookup(specimenId: string) {
  return app.request(
    '/api/demo-references/lookup',
    jsonRequest({ specimenId }),
  );
}

test('found and missing records both identify their synthetic provenance', async () => {
  const found = await lookup('SPECIMEN-001');
  assert.equal(found.status, 200);
  const body = demoReferenceResponseSchema.parse(await found.json());
  assert.equal(body.status, 'found');
  if (body.status === 'found') {
    assert.equal(body.record.specimenId, 'SPECIMEN-001');
    assert.equal(body.record.portrait.mimeType, 'image/png');
  }
  assert.equal(body.simulated, true);
  assert.equal(body.source, 'simulated-specimen');
  const missing = await lookup('SPECIMEN-999');
  assert.equal(missing.status, 200);
  assert.deepEqual(demoReferenceResponseSchema.parse(await missing.json()), {
    status: 'not-found',
    simulated: true,
    source: 'simulated-specimen',
    record: null,
  });
});

test('lookup rejects identifiers that are not explicitly synthetic', async () => {
  assert.equal((await lookup('actual-passport-number')).status, 400);
  assert.equal((await lookup('SPECIMEN-')).status, 400);
});

test('specimen comparisons are explicitly mock and never claim a chip result', async () => {
  const compare = (specimenId: string) =>
    app.request(
      '/api/demo-references/compare',
      jsonRequest({
        specimenId,
        pagePhoto: { base64: 'cGFnZQ==', mimeType: 'image/jpeg' },
        livePhoto: { base64: 'bGl2ZQ==', mimeType: 'image/jpeg' },
      }),
    );
  const response = await compare('SPECIMEN-001');
  assert.equal(response.status, 200);
  const body = demoReferenceCompareResponseSchema.parse(await response.json());
  assert.equal(body.status, 'compared');
  if (body.status === 'compared') {
    assert.equal(body.engine.mode, 'mock');
    assert.equal(body.simulated, true);
    assert.equal(typeof body.scores.printedVsReference, 'number');
    assert.equal(typeof body.scores.referenceVsLive, 'number');
    assert.equal('chipVsLive' in body.scores, false);
  }
  const missing = await compare('SPECIMEN-999');
  assert.equal(
    demoReferenceCompareResponseSchema.parse(await missing.json()).status,
    'not-found',
  );
});

test('production rejects a simulated lookup', async () => {
  const before = env.nodeEnv;
  try {
    env.nodeEnv = 'production';
    const response = await lookup('SPECIMEN-001');
    assert.equal(response.status, 403);
    assert.equal((await response.json()).status, 'unavailable');
  } finally {
    env.nodeEnv = before;
  }
});
