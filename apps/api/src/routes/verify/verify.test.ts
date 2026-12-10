import assert from 'node:assert/strict';
import test from 'node:test';
import { jsonRequest } from '@/lib/json-request';

process.env.DATABASE_URL = '';
process.env.FACE_ENGINE = 'mock';
const { createApp } = await import('@/api');
const app = createApp();

test('the demo scoring endpoint identifies its output as simulated', async () => {
  const response = await app.request(
    '/api/verify',
    jsonRequest({
      chipPortrait: null,
      pagePhoto: { base64: 'cGFnZQ==', mimeType: 'image/jpeg' },
      livePhoto: { base64: 'bGl2ZQ==', mimeType: 'image/jpeg' },
    }),
  );
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.engine.mode, 'mock');
  assert.equal(body.scores.chipVsLive, null);
});
