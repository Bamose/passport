import assert from 'node:assert/strict';
import { test } from 'node:test';

import { keyMatches, OPEN_PATHS } from './api-key';

test('keyMatches accepts only the exact key', () => {
  assert.equal(keyMatches('secret-key', 'secret-key'), true);
  assert.equal(keyMatches('secret-kex', 'secret-key'), false);
  assert.equal(keyMatches('secret', 'secret-key'), false);
  assert.equal(keyMatches(undefined, 'secret-key'), false);
});

test('docs and health stay open', () => {
  assert.equal(OPEN_PATHS.has('/api/health'), true);
  assert.equal(OPEN_PATHS.has('/api/verify'), false);
});
