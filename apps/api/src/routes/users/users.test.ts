import assert from 'node:assert/strict';
import test from 'node:test';

process.env.DATABASE_URL = '';
const { createApp } = await import('@/api');
const app = createApp();

test('management endpoints return 503 without a database', async () => {
  const paths = [
    '/api/users',
    '/api/devices',
    '/api/model-versions',
    '/api/policy-versions',
    '/api/trust-store-versions',
    '/api/audit-events',
  ];
  for (const path of paths) {
    assert.equal((await app.request(path)).status, 503, path);
  }
});
