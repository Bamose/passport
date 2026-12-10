import type { RgbImage } from './rgb-image';

export const ALIGNED_SIZE = 112;

const TEMPLATE: [number, number][] = [
  [38.2946, 51.6963],
  [73.5318, 51.5014],
  [56.0252, 71.7366],
  [41.5493, 92.3655],
  [70.7299, 92.2041],
];

const mean = (points: [number, number][]) =>
  points
    .reduce(([sx, sy], [x, y]) => [sx + x, sy + y], [0, 0])
    .map((sum) => sum / points.length) as [number, number];

export function similarity(src: [number, number][]) {
  const [mx, my] = mean(src);
  const [tx, ty] = mean(TEMPLATE);
  let dot = 0;
  let cross = 0;
  let norm = 0;
  src.forEach(([x, y], i) => {
    const [u, v] = TEMPLATE[i] ?? [0, 0];
    const sx = x - mx;
    const sy = y - my;
    dot += sx * (u - tx) + sy * (v - ty);
    cross += sx * (v - ty) - sy * (u - tx);
    norm += sx * sx + sy * sy;
  });
  const a = dot / norm;
  const b = cross / norm;
  return { a, b, tx: tx - (a * mx - b * my), ty: ty - (b * mx + a * my) };
}

function sample(image: RgbImage, x: number, y: number, c: number) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const px = (xx: number, yy: number) => {
    if (xx < 0 || yy < 0 || xx >= image.width || yy >= image.height) {
      return 0;
    }
    return image.data[(yy * image.width + xx) * 3 + c] ?? 0;
  };
  const top = px(x0, y0) * (1 - fx) + px(x0 + 1, y0) * fx;
  const bottom = px(x0, y0 + 1) * (1 - fx) + px(x0 + 1, y0 + 1) * fx;
  return top * (1 - fy) + bottom * fy;
}

export function alignFace(image: RgbImage, landmarks: [number, number][]) {
  const { a, b, tx, ty } = similarity(landmarks);
  const det = a * a + b * b;
  const plane = ALIGNED_SIZE * ALIGNED_SIZE;
  const out = new Float32Array(plane * 3);
  for (let v = 0; v < ALIGNED_SIZE; v++) {
    for (let u = 0; u < ALIGNED_SIZE; u++) {
      const du = u - tx;
      const dv = v - ty;
      const x = (a * du + b * dv) / det;
      const y = (-b * du + a * dv) / det;
      for (let c = 0; c < 3; c++) {
        out[c * plane + v * ALIGNED_SIZE + u] = sample(image, x, y, c);
      }
    }
  }
  return out;
}
