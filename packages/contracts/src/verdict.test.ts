import assert from 'node:assert/strict';
import test from 'node:test';

import { evaluateCheck, type FaceScores } from './index';

const matching: FaceScores = {
  printedVsChip: 0.8,
  chipVsLive: 0.8,
  printedVsLive: 0.8,
  liveness: 0.9,
  morphDifferential: 0.1,
  morphSingle: 0.1,
};

test('unverified, failed and missing references always require review', () => {
  for (const signature of [
    'signed-unanchored',
    'failed',
    'not-read',
  ] as const) {
    const result = evaluateCheck({
      signature,
      clone: 'not-checked',
      scores: matching,
      morphMode: 'off',
    });
    assert.equal(result.verdict, 'review', signature);
  }
});

test('a verified reference and matching comparisons may be clear', () => {
  const result = evaluateCheck({
    signature: 'verified',
    clone: 'not-checked',
    scores: matching,
    morphMode: 'off',
  });
  assert.equal(result.verdict, 'clear');
  assert.equal(result.lights.clone, 'grey');
});

test('a missing comparison is unavailable and requires review', () => {
  const result = evaluateCheck({
    signature: 'verified',
    clone: 'not-checked',
    morphMode: 'off',
    scores: { ...matching, chipVsLive: null },
  });
  assert.equal(result.verdict, 'review');
  assert.ok(result.reasonCodes.includes('COMPARISON_UNAVAILABLE'));
  assert.ok(!result.reasonCodes.includes('FACE_NOT_FOUND'));
});

test('a failed clone check or liveness signal requires review', () => {
  for (const [clone, scores] of [
    ['failed', matching],
    ['not-checked', { ...matching, liveness: 0.1 }],
  ] as const) {
    assert.equal(
      evaluateCheck({ signature: 'verified', clone, scores, morphMode: 'off' })
        .verdict,
      'review',
    );
  }
});

test('morph signals affect advisory mode but not silent mode', () => {
  const scores = { ...matching, morphDifferential: 0.9 };
  const input = {
    signature: 'verified',
    clone: 'not-checked',
    scores,
  } as const;
  const silent = evaluateCheck({ ...input, morphMode: 'silent' });
  const advisory = evaluateCheck({ ...input, morphMode: 'advisory' });
  assert.equal(silent.verdict, 'clear');
  assert.ok(!silent.reasonCodes.includes('MORPH_SUSPECTED'));
  assert.equal(advisory.verdict, 'review');
  assert.ok(advisory.reasonCodes.includes('MORPH_SUSPECTED'));
});

test('a signature that could not be checked keeps the chip as evidence', () => {
  const result = evaluateCheck({
    signature: 'unverifiable',
    clone: 'not-checked',
    scores: matching,
    morphMode: 'off',
  });
  assert.equal(result.verdict, 'review');
  assert.equal(result.trustAnchor, 'none');
  assert.equal(result.lights.signature, 'amber');
  assert.equal(result.lights.printedVsChip, 'green');
  assert.deepEqual(
    result.reasonCodes.filter((code) => !code.includes('MATCHES')),
    ['CHIP_SIGNATURE_UNVERIFIABLE', 'NO_TRUSTED_REFERENCE'],
  );
});
