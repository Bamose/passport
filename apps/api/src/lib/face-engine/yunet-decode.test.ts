import assert from 'node:assert/strict';
import test from 'node:test';
import { decodeYunet } from './yunet-decode';

const SIZE = 64;

function outputs(hits: { stride: number; index: number; scale: number }[]) {
  const data: Record<string, Float32Array> = {};
  for (const stride of [8, 16, 32]) {
    const cells = (SIZE / stride) ** 2;
    data[`cls_${stride}`] = new Float32Array(cells);
    data[`obj_${stride}`] = new Float32Array(cells);
    data[`bbox_${stride}`] = new Float32Array(cells * 4);
    data[`kps_${stride}`] = new Float32Array(cells * 10);
  }
  for (const { stride, index, scale } of hits) {
    (data[`cls_${stride}`] as Float32Array)[index] = 0.9;
    (data[`obj_${stride}`] as Float32Array)[index] = 0.9;
    const bbox = data[`bbox_${stride}`] as Float32Array;
    bbox[index * 4 + 2] = Math.log(scale);
    bbox[index * 4 + 3] = Math.log(scale);
  }
  return (name: string) => data[name] as Float32Array;
}

test('no confident cell means no face', () => {
  assert.equal(decodeYunet(outputs([]), SIZE, 1), null);
});

test('the largest confident face wins and maps back to the photo', () => {
  const face = decodeYunet(
    outputs([
      { stride: 8, index: 0, scale: 1 },
      { stride: 32, index: 3, scale: 1.5 },
    ]),
    SIZE,
    0.5,
  );
  assert.ok(face);
  assert.deepEqual(
    face.box.map((value) => Math.round(value)),
    [16, 16, 96, 96],
  );
  assert.ok(Math.abs(face.score - 0.9) < 1e-6);
});
