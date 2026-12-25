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
import { cleanupDevice } from './cleanup-device';

if (!isDatabaseConfigured()) {
  throw new Error('DATABASE_URL is required for e2e tests');
}
env.apiKey = 'e2e-key';
const app = createApp();
const deviceId = randomUUID();
const pair = generateKeyPairSync('ec', { namedCurve: 'P-256' });
const publicKey = pair.publicKey
  .export({ format: 'der', type: 'spki' })
  .toString('base64');
const state = {
  lockMode: 'locked',
  deviceOwner: true,
  escapeCount: 0,
  appliedPinVersion: 0,
  pinSource: 'phone',
  appVersion: '1.0.0',
};
const withKey = (path: string, method = 'GET', body?: unknown) => {
  const request = body === undefined ? {} : jsonRequest(body);
  const headers = { ...request.headers, 'x-api-key': 'e2e-key' };
  return app.request(`/api/${path}`, { ...request, method, headers });
};
const report = (changes = {}) => {
  const request = jsonRequest({ ...state, ...changes });
  const time = String(Date.now());
  const path = '/api/kiosks/report';
  const body = Buffer.from(String(request.body));
  const message = signedMessage({ method: 'POST', path, time, body });
  const signature = sign('sha256', Buffer.from(message), pair.privateKey);
  const headers = {
    ...request.headers,
    [DEVICE_ID_HEADER]: deviceId,
    [DEVICE_TIME_HEADER]: time,
    [DEVICE_SIGNATURE_HEADER]: signature.toString('base64'),
  };
  return app.request(path, { ...request, headers });
};
const change = (body: unknown) => withKey(`kiosks/${deviceId}`, 'PATCH', body);

after(async () => {
  await dbAdmin((db) => cleanupDevice(db, deviceId));
  await closeDb();
});

test('only a signed phone can report and receive settings', async () => {
  await withKey('devices', 'POST', { deviceId, publicKey });
  assert.equal((await change({ lockEnabled: false })).status, 404);
  assert.equal((await withKey('kiosks/report', 'POST', state)).status, 403);
  const first = await report();
  assert.deepEqual(await first.json(), {
    lockEnabled: true,
    area: null,
    pin: null,
  });
});

test('the console sets the PIN and the phone picks it up once', async () => {
  assert.equal((await change({ pin: '123456' })).status, 400);
  assert.equal((await change({ pin: '48291' })).status, 400);
  assert.equal((await change({})).status, 400);
  const changed = await change({ pin: '482915' });
  assert.equal(changed.status, 200);
  const text = await changed.text();
  assert.equal(JSON.parse(text).pinPending, true);
  const { pin } = await (await report()).json();
  assert.equal(pin.version, 1);
  assert.equal(text.includes(pin.hash) || text.includes(pin.salt), false);
  const applied = { appliedPinVersion: 1, pinSource: 'console' };
  assert.equal((await (await report(applied)).json()).pin, null);
  const { items } = await (await withKey('kiosks')).json();
  const mine = items.find(
    (item: { deviceId: string }) => item.deviceId === deviceId,
  );
  assert.equal(mine.pinPending, false);
  assert.equal(mine.pinSource, 'console');
});

test('the area reaches the phone and its state reaches the console', async () => {
  const area = { lat: 8.9779, lng: 38.7993, radiusM: 300 };
  assert.equal((await change({ area: { ...area, lat: 91 } })).status, 400);
  assert.equal((await change({ area: { ...area, radiusM: 5 } })).status, 400);
  assert.equal((await change({ area })).status, 200);
  const outside = { locationState: 'outside', distanceM: 1200 };
  assert.deepEqual((await (await report(outside)).json()).area, area);
  const kept = await (await change({ lockEnabled: true })).json();
  assert.deepEqual(kept.area, area);
  assert.equal(kept.locationState, 'outside');
  assert.equal(kept.distanceM, 1200);
  assert.equal((await (await change({ area: null })).json()).area, null);
});

test('the lock can be turned off, and a revoked phone gets nothing', async () => {
  assert.equal((await change({ lockEnabled: false })).status, 200);
  const applied = { appliedPinVersion: 1, lockMode: 'off', escapeCount: 2 };
  assert.equal((await (await report(applied)).json()).lockEnabled, false);
  await withKey(`devices/${deviceId}`, 'PATCH', { status: 'revoked' });
  assert.equal((await report(applied)).status, 403);
  assert.equal((await change({ lockEnabled: true })).status, 409);
});
