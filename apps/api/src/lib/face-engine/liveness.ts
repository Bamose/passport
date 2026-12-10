import sharp from 'sharp';
import { toPlanarBgr } from './planar';
import { type RgbImage, rawInput } from './rgb-image';
import { runModel } from './sessions';
import type { Face } from './yunet-decode';

const SIZE = 80;
const SCALE = 2.7;
const REAL_CLASS = 1;

export function livenessCrop(image: RgbImage, [x, y, w, h]: Face['box']) {
  const maxX = image.width - 1;
  const maxY = image.height - 1;
  const scale = Math.min(maxY / h, maxX / w, SCALE);
  const cw = w * scale;
  const ch = h * scale;
  const left = Math.min(Math.max(x + w / 2 - cw / 2, 0), maxX - cw);
  const top = Math.min(Math.max(y + h / 2 - ch / 2, 0), maxY - ch);
  return {
    left: Math.max(0, Math.round(left)),
    top: Math.max(0, Math.round(top)),
    width: Math.max(1, Math.round(cw)),
    height: Math.max(1, Math.round(ch)),
  };
}

export async function livenessScore(image: RgbImage, face: Face) {
  const crop = await sharp(image.data, rawInput(image))
    .extract(livenessCrop(image, face.box))
    .resize(SIZE, SIZE, { fit: 'fill' })
    .raw()
    .toBuffer();
  const outputs = await runModel('liveness', toPlanarBgr(crop, SIZE, SIZE), [
    1,
    3,
    SIZE,
    SIZE,
  ]);
  const logits = Array.from(Object.values(outputs)[0]?.data as Float32Array);
  const peak = Math.max(...logits);
  const exp = logits.map((value) => Math.exp(value - peak));
  const total = exp.reduce((sum, value) => sum + value, 0);
  return (exp[REAL_CLASS] ?? 0) / total;
}
