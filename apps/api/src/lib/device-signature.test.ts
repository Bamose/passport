import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import test from 'node:test';
import {
  isFresh,
  readDeviceKey,
  SIGNATURE_WINDOW_MS,
  signatureMatches,
  signedMessage,
} from './device-signature';

const makeKey = (namedCurve: string) => {
  const pair = generateKeyPairSync('ec', { namedCurve });
  const spki = pair.publicKey.export({ format: 'der', type: 'spki' });
  return { ...pair, spki: spki.toString('base64') };
};
const { privateKey, spki } = makeKey('P-256');
const request = {
  method: 'POST',
  path: '/api/checks',
  time: '1000',
  body: Buffer.from('{"a":1}'),
};
const signature = sign(
  'sha256',
  Buffer.from(signedMessage(request)),
  privateKey,
).toString('base64');

test('accepts the exact signed request only', () => {
  assert.ok(signatureMatches(spki, { ...request, signature }));
  for (const change of [
    { body: Buffer.from('{"a":2}') },
    { path: '/api/devices' },
    { time: '1001' },
    { signature: 'AAAA' },
  ]) {
    assert.ok(!signatureMatches(spki, { ...request, signature, ...change }));
  }
  assert.ok(
    !signatureMatches(makeKey('P-256').spki, { ...request, signature }),
  );
});

test('only P-256 keys are accepted', () => {
  assert.ok(readDeviceKey(spki));
  assert.equal(readDeviceKey(makeKey('P-384').spki), null);
  assert.equal(readDeviceKey('bm90IGEga2V5'), null);
});

test('old, future and unreadable times are refused', () => {
  const now = 10_000_000;
  assert.ok(isFresh(String(now - SIGNATURE_WINDOW_MS), now));
  assert.ok(!isFresh(String(now - SIGNATURE_WINDOW_MS - 1), now));
  assert.ok(!isFresh(String(now + SIGNATURE_WINDOW_MS + 1), now));
  assert.ok(!isFresh('soon', now));
});
