import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import { jsonRequest } from '@/lib/json-request';
import { makeCheckRecord } from './lib/check-fixture';

process.env.DATABASE_URL = '';
const { createApp } = await import('@/api');
const app = createApp();

test('checks endpoints return 503 without a database', async () => {
  const record = makeCheckRecord({ deviceId: randomUUID() });
  const created = await app.request('/api/checks', jsonRequest(record));
  const listed = await app.request('/api/checks');
  assert.equal(created.status, 503);
  assert.equal(listed.status, 503);
});

test('device enrolment returns 503 without a database', async () => {
  const response = await app.request(
    '/api/devices',
    jsonRequest({ deviceId: randomUUID() }),
  );
  assert.equal(response.status, 503);
});

test('health reports a missing database', async () => {
  const response = await app.request('/api/health');
  assert.deepEqual(await response.json(), {
    status: 'ok',
    database: 'not_configured',
  });
});
