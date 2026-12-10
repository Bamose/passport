import assert from 'node:assert/strict';
import test from 'node:test';
import { similarity } from './align';
import { livenessCrop } from './liveness';

const TEMPLATE: [number, number][] = [
  [38.2946, 51.6963],
  [73.5318, 51.5014],
  [56.0252, 71.7366],
  [41.5493, 92.3655],
  [70.7299, 92.2041],
];

test('landmarks already on the template give the identity transform', () => {
  const { a, b, tx, ty } = similarity(TEMPLATE);
  assert.ok(Math.abs(a - 1) < 1e-9 && Math.abs(b) < 1e-9);
  assert.ok(Math.abs(tx) < 1e-9 && Math.abs(ty) < 1e-9);
});

test('a face twice the size and shifted is scaled back onto the template', () => {
  const moved = TEMPLATE.map(([x, y]) => [x * 2 + 100, y * 2 + 40]) as [
    number,
    number,
  ][];
  const { a, b, tx, ty } = similarity(moved);
  assert.ok(Math.abs(a - 0.5) < 1e-9 && Math.abs(b) < 1e-9);
  assert.ok(Math.abs(tx + 50) < 1e-9 && Math.abs(ty + 20) < 1e-9);
});

test('the liveness crop stays inside the photo near an edge', () => {
  const image = { data: new Uint8Array(0), width: 400, height: 300 };
  const crop = livenessCrop(image, [5, 5, 100, 100]);
  assert.equal(crop.left, 0);
  assert.equal(crop.top, 0);
  assert.ok(crop.left + crop.width <= 400 && crop.top + crop.height <= 300);
});
