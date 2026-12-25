import assert from 'node:assert/strict';
import test from 'node:test';
import { distanceText, readPlace } from './kiosk-area';

test('reads coordinates pasted from a map', () => {
  assert.deepEqual(readPlace('8.9779, 38.7993'), { lat: 8.9779, lng: 38.7993 });
  assert.deepEqual(readPlace(' -1.5 36 '), { lat: -1.5, lng: 36 });
  for (const text of ['', 'Bole', '8.9', '91, 10', '10, 181', '1, 2, 3']) {
    assert.equal(readPlace(text), null, text);
  }
});

test('shows distances in metres, then kilometres', () => {
  assert.equal(distanceText(840), '840 m');
  assert.equal(distanceText(1240), '1.2 km');
});
