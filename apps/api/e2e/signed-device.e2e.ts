import assert from 'node:assert/strict';
import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { after, test } from 'node:test';
import { createApp } from '@/api';
import { closeDb, dbAdmin, isDatabaseConfigured } from '@/db';
import {
  DEVICE_ID_HEADER,
  DEVICE_SIGNATURE_HEADER,
  DEVICE_TIME_HEADER,
  signedMessage,
} from '@/lib/device-signature';
import { env } from '@/lib/env';
import { jsonRequest } from '@/lib/json-request';
import { makeCheckRecord } from '@/routes/checks/lib/check-fixture';
import { cleanupDevice } from './cleanup-device';

if (!isDatabaseConfigured()) {
  throw new Error('DATABASE_URL is required for e2e tests');
}
env.apiKey = 'e2e-key';
const app = createApp();
const deviceId = randomUUID();
const makeKey = () => {
  const pair = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const spki = pair.publicKey.export({ format: 'der', type: 'spki' });
  return { privateKey: pair.privateKey, publicKey: spki.toString('base64') };
};
const { privateKey, publicKey } = makeKey();
const enrol = (body: unknown) => {
  const request = jsonRequest(body);
  const headers = { ...request.headers, 'x-api-key': env.apiKey };
  return app.request('/api/devices', { ...request, headers });
};
const sendSigned = (record: unknown, time = String(Date.now())) => {
  const request = jsonRequest(record);
  const message = signedMessage({
    method: 'POST',
    path: '/api/checks',
    time,
    body: Buffer.from(String(request.body)),
  });
  const headers = {
    ...request.headers,
    [DEVICE_ID_HEADER]: deviceId,
    [DEVICE_TIME_HEADER]: time,
    [DEVICE_SIGNATURE_HEADER]: sign(
      'sha256',
      Buffer.from(message),
      privateKey,
    ).toString('base64'),
  };
  return app.request('/api/checks', { ...request, headers });
};

after(async () => {
  await dbAdmin((db) => cleanupDevice(db, deviceId));
  await closeDb();
});

test('a device keeps its first key and then signs instead of the key', async () => {
  const plain = await (await enrol({ deviceId })).json();
  assert.equal(plain.signedRequests, false);
  const keyed = await enrol({ deviceId, publicKey });
  assert.equal((await keyed.json()).signedRequests, true);
  assert.equal((await enrol({ deviceId, publicKey })).status, 200);
  const other = await enrol({ deviceId, publicKey: makeKey().publicKey });
  assert.equal(other.status, 409);

  const record = makeCheckRecord({ deviceId, signature: 'unverifiable' });
  assert.equal((await sendSigned(record)).status, 201);
  assert.equal((await sendSigned(record)).status, 200);
});

test('unsigned, stale and borrowed signatures are refused', async () => {
  const record = makeCheckRecord({ deviceId });
  const unsigned = jsonRequest(record);
  const withKey = await app.request('/api/checks', {
    ...unsigned,
    headers: { ...unsigned.headers, 'x-api-key': env.apiKey },
  });
  assert.equal(withKey.status, 403);
  assert.equal((await app.request('/api/checks', unsigned)).status, 401);
  const stale = await sendSigned(record, '1000');
  assert.equal(stale.status, 401);
  assert.ok((await stale.json()).serverTime > 1000);
  const borrowed = makeCheckRecord({ deviceId: randomUUID() });
  assert.equal((await sendSigned(borrowed)).status, 403);
});
