export type Face = {
  box: [number, number, number, number];
  landmarks: [number, number][];
  score: number;
};

const STRIDES = [8, 16, 32] as const;
const MIN_SCORE = 0.6;
const NMS_IOU = 0.3;

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

function iou(a: Face['box'], b: Face['box']) {
  const x = Math.max(
    0,
    Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]),
  );
  const y = Math.max(
    0,
    Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]),
  );
  const inter = x * y;
  return inter / (a[2] * a[3] + b[2] * b[3] - inter);
}

function candidatesFor(
  read: (name: string) => Float32Array,
  stride: number,
  size: number,
  ratio: number,
) {
  const cols = size / stride;
  const cls = read(`cls_${stride}`);
  const obj = read(`obj_${stride}`);
  const bbox = read(`bbox_${stride}`);
  const kps = read(`kps_${stride}`);
  const faces: Face[] = [];
  for (let i = 0; i < cls.length; i++) {
    const score = Math.sqrt(clamp01(cls[i] ?? 0) * clamp01(obj[i] ?? 0));
    if (score < MIN_SCORE) {
      continue;
    }
    const col = i % cols;
    const row = Math.floor(i / cols);
    const at = (j: number, k: number) =>
      (k === 0 ? bbox[i * 4 + j] : kps[i * 10 + j]) ?? 0;
    const w = Math.exp(at(2, 0)) * stride;
    const h = Math.exp(at(3, 0)) * stride;
    const cx = (col + at(0, 0)) * stride;
    const cy = (row + at(1, 0)) * stride;
    faces.push({
      score,
      box: [(cx - w / 2) / ratio, (cy - h / 2) / ratio, w / ratio, h / ratio],
      landmarks: [0, 1, 2, 3, 4].map((p) => [
        ((at(p * 2, 1) + col) * stride) / ratio,
        ((at(p * 2 + 1, 1) + row) * stride) / ratio,
      ]),
    });
  }
  return faces;
}

export function decodeYunet(
  read: (name: string) => Float32Array,
  size: number,
  ratio: number,
): Face | null {
  const all = STRIDES.flatMap((stride) =>
    candidatesFor(read, stride, size, ratio),
  ).sort((a, b) => b.score - a.score);
  const kept: Face[] = [];
  for (const face of all) {
    if (kept.every((other) => iou(face.box, other.box) < NMS_IOU)) {
      kept.push(face);
    }
  }
  const area = (face: Face) => face.box[2] * face.box[3];
  return kept.sort((a, b) => area(b) - area(a))[0] ?? null;
}
