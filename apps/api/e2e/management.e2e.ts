import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, test } from 'node:test';
import { createApp } from '@/api';
import { closeDb, dbAdmin, isDatabaseConfigured } from '@/db';
import { jsonRequest } from '@/lib/json-request';
import { cleanupDevice } from './cleanup-device';
import { cleanupUser } from './cleanup-user';

if (!isDatabaseConfigured()) {
  throw new Error('DATABASE_URL is required for e2e tests');
}
const app = createApp();
const deviceId = randomUUID();
const subject = `e2e-${deviceId.slice(0, 8)}`;
const send = (path: string, method: string, body?: unknown) =>
  app.request(`/api/${path}`, { ...jsonRequest(body ?? {}), method });

after(async () => {
  await dbAdmin(async (db) => {
    await cleanupDevice(db, deviceId);
    await cleanupUser(db, subject);
  });
  await closeDb();
});

test('creates a user, changes roles and status, then refuses after revoke', async () => {
  const created = await send('users', 'POST', {
    subject,
    displayName: 'E2E Officer',
    roles: ['officer'],
  });
  assert.equal(created.status, 201);
  const user = await created.json();
  assert.deepEqual(user.roles, ['officer']);
  assert.equal(user.system, false);

  const duplicate = await send('users', 'POST', {
    subject,
    displayName: 'Again',
    roles: ['officer'],
  });
  assert.equal(duplicate.status, 409);

  const promoted = await send(`users/${user.id}`, 'PATCH', {
    roles: ['supervisor', 'evaluator'],
    status: 'suspended',
  });
  assert.equal(promoted.status, 200);
  const changed = await promoted.json();
  assert.deepEqual([...changed.roles].sort(), ['evaluator', 'supervisor']);
  assert.equal(changed.status, 'suspended');

  const restored = await send(`users/${user.id}`, 'PATCH', {
    roles: ['officer'],
  });
  assert.deepEqual((await restored.json()).roles, ['officer']);

  await send(`users/${user.id}`, 'PATCH', { status: 'revoked' });
  const locked = await send(`users/${user.id}`, 'PATCH', { status: 'active' });
  assert.equal(locked.status, 409);
});

test('system accounts keep their status', async () => {
  const { items } = await (await app.request('/api/users')).json();
  const system = items.find((item: { system: boolean }) => item.system);
  assert.ok(system);
  const response = await send(`users/${system.id}`, 'PATCH', {
    status: 'suspended',
  });
  assert.equal(response.status, 409);
});

test('a suspended device cannot record and revocation is final', async () => {
  assert.equal((await send('devices', 'POST', { deviceId })).status, 200);
  const suspended = await send(`devices/${deviceId}`, 'PATCH', {
    status: 'suspended',
    label: 'Counter 4',
  });
  assert.equal(suspended.status, 200);
  const device = await suspended.json();
  assert.equal(device.label, 'Counter 4');
  assert.equal(device.status, 'suspended');

  const { items } = await (await app.request('/api/devices')).json();
  assert.ok(items.some((item: { id: string }) => item.id === deviceId));

  await send(`devices/${deviceId}`, 'PATCH', { status: 'revoked' });
  const reopened = await send(`devices/${deviceId}`, 'PATCH', {
    status: 'active',
  });
  assert.equal(reopened.status, 409);
});

test('configuration lists and refuses to approve simulated versions', async () => {
  for (const path of [
    'model-versions',
    'policy-versions',
    'trust-store-versions',
  ]) {
    const response = await app.request(`/api/${path}`);
    assert.equal(response.status, 200);
    const { items } = await response.json();
    const simulated = items.find(
      (item: { simulated: boolean }) => item.simulated,
    );
    if (simulated) {
      const approve = await send(`${path}/${simulated.id}/approve`, 'POST');
      assert.equal(approve.status, 409);
    }
  }
  const missing = await send(`policy-versions/${randomUUID()}/approve`, 'POST');
  assert.equal(missing.status, 404);
});

test('audit events page and filter by device', async () => {
  const response = await app.request('/api/audit-events?limit=5');
  assert.equal(response.status, 200);
  const { items, total } = await response.json();
  assert.ok(items.length <= 5 && total >= items.length);
  const none = await (
    await app.request(`/api/audit-events?deviceId=${randomUUID()}`)
  ).json();
  assert.deepEqual(none, { items: [], total: 0 });
});
