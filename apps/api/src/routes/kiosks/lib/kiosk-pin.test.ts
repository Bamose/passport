import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hashPin, isSimplePin } from './kiosk-pin';

test('repeated and counting PINs are too simple', () => {
  for (const pin of ['000000', '777777', '123456', '654321']) {
    assert.equal(isSimplePin(pin), true, pin);
  }
  assert.equal(isSimplePin('482915'), false);
  assert.equal(isSimplePin('135791'), false);
});

test('the PIN hash matches the vector the phone is tested with', async () => {
  const made = await hashPin('482915', Buffer.alloc(16, 7));
  assert.equal(made.pinSalt, 'BwcHBwcHBwcHBwcHBwcHBw==');
  assert.equal(made.pinHash, 'oCxuMSXPIS/tLDCNKeBmnFSc43dLJ79+E8wUD+7xOAk=');
  assert.equal(made.pinIterations, 210_000);
});

test('the same PIN gets a new salt each time', async () => {
  const [first, second] = await Promise.all([
    hashPin('482915'),
    hashPin('482915'),
  ]);
  assert.notEqual(first.pinHash, second.pinHash);
});
