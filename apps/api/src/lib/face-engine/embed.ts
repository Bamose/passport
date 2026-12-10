import { ALIGNED_SIZE, alignFace } from './align';
import type { RgbImage } from './rgb-image';
import { runModel } from './sessions';

export async function embedFace(
  image: RgbImage,
  landmarks: [number, number][],
) {
  const outputs = await runModel('embedder', alignFace(image, landmarks), [
    1,
    3,
    ALIGNED_SIZE,
    ALIGNED_SIZE,
  ]);
  const vector = Object.values(outputs)[0]?.data as Float32Array;
  const norm = Math.hypot(...vector) || 1;
  return vector.map((value) => value / norm);
}

export const cosine = (a: Float32Array, b: Float32Array) =>
  a.reduce((sum, value, i) => sum + value * (b[i] ?? 0), 0);
