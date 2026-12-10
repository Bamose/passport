import assert from 'node:assert/strict';
import test from 'node:test';
import { sha256Json } from './canonical-json';

test('request hash ignores key order and undefined fields', () => {
  assert.equal(
    sha256Json({ a: 1, b: { c: [1, 2], d: undefined } }),
    sha256Json({ b: { c: [1, 2] }, a: 1 }),
  );
  assert.notEqual(sha256Json({ a: 1 }), sha256Json({ a: 2 }));
});
