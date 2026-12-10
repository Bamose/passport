import type {
  ImagePayload,
  VerifyRequest,
  VerifyResponse,
} from '@photo-check/contracts';
import { detectFace } from './detect';
import { cosine, embedFace } from './embed';
import { livenessScore } from './liveness';
import { ONNX_ENGINE_VERSION } from './models';
import { decodeImage, toJpegBase64 } from './rgb-image';

const MATCH_SCALE = 0.8;

const round = (value: number) => Number(value.toFixed(3));
const toScore = (value: number) =>
  round(Math.min(Math.max(value / MATCH_SCALE, 0), 1));

async function analyse(payload: ImagePayload, withLiveness: boolean) {
  const image = await decodeImage(payload);
  const face = await detectFace(image);
  if (!face) {
    return { image, embedding: null, liveness: null };
  }
  const [embedding, liveness] = await Promise.all([
    embedFace(image, face.landmarks),
    withLiveness ? livenessScore(image, face) : null,
  ]);
  return { image, embedding, liveness };
}

type Analysis = Awaited<ReturnType<typeof analyse>>;

const match = (a: Analysis | null, b: Analysis | null) =>
  a?.embedding && b?.embedding
    ? toScore(cosine(a.embedding, b.embedding))
    : null;

function chipJpeg(payload: ImagePayload | null, chip: Analysis | null) {
  if (!(payload && chip)) {
    return Promise.resolve(null);
  }
  return payload.mimeType === 'image/jpeg'
    ? Promise.resolve(payload.base64)
    : toJpegBase64(chip.image);
}

export async function onnxScore(
  request: VerifyRequest,
): Promise<VerifyResponse> {
  const startedAt = performance.now();
  const [page, live, chip] = await Promise.all([
    analyse(request.pagePhoto, false),
    analyse(request.livePhoto, true),
    request.chipPortrait ? analyse(request.chipPortrait, false) : null,
  ]);
  return {
    scores: {
      printedVsChip: match(page, chip),
      chipVsLive: match(chip, live),
      printedVsLive: match(page, live),
      liveness: live.liveness === null ? null : round(live.liveness),
      morphDifferential: null,
      morphSingle: null,
    },
    chipPortraitJpeg: await chipJpeg(request.chipPortrait, chip),
    engine: { version: ONNX_ENGINE_VERSION, mode: 'onnx' },
    timingsMs: { total: Math.round(performance.now() - startedAt) },
  };
}
