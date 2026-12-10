import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, test } from 'node:test';
import {
  checkDetailSchema,
  checkListResponseSchema,
} from '@photo-check/contracts';
import { createApp } from '@/api';
import { closeDb, dbAdmin, isDatabaseConfigured } from '@/db';
import { jsonRequest } from '@/lib/json-request';
import { makeCheckRecord } from '@/routes/checks/lib/check-fixture';
import { cleanupDevice } from './cleanup-device';

if (!isDatabaseConfigured()) {
  throw new Error('DATABASE_URL is required for e2e tests');
}
const app = createApp();
const deviceId = randomUUID();
const post = (path: string, body: unknown) =>
  app.request(`/api/${path}`, jsonRequest(body));

before(async () => {
  const enrolled = await post('devices', { deviceId });
  assert.equal(enrolled.status, 200);
  assert.equal((await enrolled.json()).status, 'active');
});

after(async () => {
  await dbAdmin((db) => cleanupDevice(db, deviceId));
  await closeDb();
});

test('health reaches the database', async () => {
  const health = await (await app.request('/api/health')).json();
  assert.deepEqual(health, { status: 'ok', database: 'connected' });
});

test('an unenrolled device cannot record checks', async () => {
  const response = await post(
    'checks',
    makeCheckRecord({ deviceId: randomUUID() }),
  );
  assert.equal(response.status, 403);
});

test('records, retries and chains checks end to end', async () => {
  const first = makeCheckRecord({ deviceId });
  const created = await post('checks', first);
  assert.equal(created.status, 201);
  const saved = await created.json();
  assert.equal(saved.sequenceNo, 1);
  assert.equal(saved.duplicate, false);

  const retry = await post('checks', first);
  assert.equal(retry.status, 200);
  assert.deepEqual(await retry.json(), { ...saved, duplicate: true });

  const tampered = await post('checks', { ...first, durationMs: 1 });
  assert.equal(tampered.status, 409);

  const second = makeCheckRecord({
    deviceId,
    prevHash: first.hash,
    signature: 'not-read',
    decision: 'refer',
  });
  const chained = await post('checks', second);
  assert.equal(chained.status, 201);
  const secondSaved = await chained.json();
  assert.equal(secondSaved.sequenceNo, 2);

  const detail = checkDetailSchema.parse(
    await (await app.request(`/api/checks/${secondSaved.id}`)).json(),
  );
  assert.equal(detail.mode, 'demonstration');
  assert.equal(detail.simulated, true);
  assert.equal(detail.referenceType, 'none');
  assert.equal(detail.advisory, 'review');
  assert.equal(detail.outcome, 'refer');
  assert.equal(detail.overridden, false);
  assert.equal(detail.engineVersion, 'mock-0.1.0');
  assert.equal(detail.results.length, 5);
  assert.deepEqual(detail.audit, {
    sequenceNo: 2,
    eventHash: second.hash,
    previousHash: first.hash,
    chainContinuous: true,
  });

  const list = checkListResponseSchema.parse(
    await (await app.request('/api/checks?limit=200')).json(),
  );
  const ids = list.items.map((item) => item.id);
  assert.ok(ids.includes(saved.id) && ids.includes(secondSaved.id));
});

test('an override is stored with its reason', async () => {
  const record = makeCheckRecord({ deviceId, decision: 'refer' });
  const created = await post('checks', record);
  assert.equal(created.status, 201);
  const { id } = await created.json();
  const detail = checkDetailSchema.parse(
    await (await app.request(`/api/checks/${id}`)).json(),
  );
  assert.equal(detail.advisory, 'clear');
  assert.equal(detail.overridden, true);
  assert.equal(detail.overrideReasonCode, 'OFFICER_CONCERN');
  assert.equal(detail.audit?.chainContinuous, false);
});

test('inconsistent advisories and unknown engines are rejected', async () => {
  const record = makeCheckRecord({ deviceId });
  const forged = await post('checks', { ...record, verdict: 'review' });
  assert.equal(forged.status, 400);
  const { issues } = (await forged.json()) as { issues: { path: string[] }[] };
  assert.deepEqual(
    issues.map((issue) => issue.path.join()),
    ['verdict', 'overrideReasonCode'],
  );
  const unknown = await post(
    'checks',
    makeCheckRecord({ deviceId, engineVersion: 'unregistered-9' }),
  );
  assert.equal(unknown.status, 400);
});

test('an unknown check is not found', async () => {
  const response = await app.request(`/api/checks/${randomUUID()}`);
  assert.equal(response.status, 404);
});
