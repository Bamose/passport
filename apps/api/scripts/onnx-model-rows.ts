import {
  MODELS,
  type ModelSpec,
  ONNX_ENGINE_VERSION,
} from '@/lib/face-engine/models';

const meta = (spec: ModelSpec) => ({
  model: spec.name,
  modelVersion: spec.version,
  licence: spec.licence,
  source: spec.source,
  file: spec.file,
});

export const onnxModelRows = () => [
  {
    modelName: `${MODELS.detector.name}+${MODELS.embedder.name}`,
    version: ONNX_ENGINE_VERSION,
    purpose: 'face_match' as const,
    artifactSha256: MODELS.embedder.sha256,
    simulated: false,
    meta: {
      detector: { ...meta(MODELS.detector), sha256: MODELS.detector.sha256 },
      embedder: meta(MODELS.embedder),
    },
  },
  {
    modelName: MODELS.liveness.name,
    version: ONNX_ENGINE_VERSION,
    purpose: 'liveness' as const,
    artifactSha256: MODELS.liveness.sha256,
    simulated: false,
    meta: meta(MODELS.liveness),
  },
];
