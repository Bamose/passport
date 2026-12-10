import { existsSync } from 'node:fs';
import * as ort from 'onnxruntime-node';
import { env } from '@/lib/env';
import { EngineUnavailableError } from './errors';
import { MODELS, type ModelKey, modelPath } from './models';

const sessions = new Map<ModelKey, Promise<ort.InferenceSession>>();

const threadOptions = () =>
  env.faceThreads > 0
    ? { intraOpNumThreads: env.faceThreads, interOpNumThreads: 1 }
    : {};

export const modelsInstalled = () =>
  (Object.keys(MODELS) as ModelKey[]).every((key) =>
    existsSync(modelPath(key)),
  );

function load(key: ModelKey) {
  if (!existsSync(modelPath(key))) {
    throw new EngineUnavailableError(
      'Face models are missing: run pnpm --filter @photo-check/api models:download',
    );
  }
  const session = ort.InferenceSession.create(modelPath(key), {
    logSeverityLevel: 3,
    ...threadOptions(),
  });
  session.catch(() => sessions.delete(key));
  sessions.set(key, session);
  return session;
}

export async function runModel(
  key: ModelKey,
  input: Float32Array,
  dims: number[],
) {
  const session = await (sessions.get(key) ?? load(key));
  const [inputName] = session.inputNames;
  if (!inputName) {
    throw new EngineUnavailableError(`Model ${key} has no input.`);
  }
  return session.run({ [inputName]: new ort.Tensor('float32', input, dims) });
}

export const warmModels = () =>
  Promise.all(
    (Object.keys(MODELS) as ModelKey[]).map(
      (key) => sessions.get(key) ?? load(key),
    ),
  );
