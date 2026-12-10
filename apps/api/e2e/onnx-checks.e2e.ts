import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, test } from 'node:test';
import { checkDetailSchema } from '@photo-check/contracts';
import { createApp } from '@/api';
import { closeDb, dbAdmin, isDatabaseConfigured } from '@/db';
import { ONNX_ENGINE_VERSION } from '@/lib/face-engine/models';
import { jsonRequest } from '@/lib/json-request';
import {
  MATCHING_SCORES,
  makeCheckRecord,
} from '@/routes/checks/lib/check-fixture';
import { cleanupDevice } from './cleanup-device';

if (!isDatabaseConfigured()) {
  throw new Error('DATABASE_URL is required for e2e tests');
}
const app = createApp();
const deviceId = randomUUID();
const post = (path: string, body: unknown) =>
  app.request(`/api/${path}`, jsonRequest(body));

before(async () => {
  assert.equal((await post('devices', { deviceId })).status, 200);
});

after(async () => {
  await dbAdmin((db) => cleanupDevice(db, deviceId));
  await closeDb();
});

test('a real engine check is stored as not simulated, morph not checked', async () => {
  const record = makeCheckRecord({
    deviceId,
    engineVersion: ONNX_ENGINE_VERSION,
    scores: { ...MATCHING_SCORES, morphDifferential: null, morphSingle: null },
  });
  const created = await post('checks', record);
  assert.equal(created.status, 201);
  const { id } = await created.json();
  const detail = checkDetailSchema.parse(
    await (await app.request(`/api/checks/${id}`)).json(),
  );
  assert.equal(detail.simulated, false);
  assert.equal(detail.mode, 'pilot');
  assert.equal(detail.engineVersion, ONNX_ENGINE_VERSION);
  const morph = detail.results.find((result) => result.kind === 'morph');
  assert.equal(morph?.status, 'not_checked');
});
