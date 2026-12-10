import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';

import {
  MODELS,
  type ModelSpec,
  modelPath,
  modelsDir,
} from '@/lib/face-engine/models';

const sha256 = (data: Uint8Array) =>
  createHash('sha256').update(data).digest('hex');

async function existingHash(path: string) {
  try {
    return sha256(await readFile(path));
  } catch {
    return null;
  }
}

async function download(spec: ModelSpec, path: string) {
  if ((await existingHash(path)) === spec.sha256) {
    return 'present';
  }
  const response = await fetch(spec.url);
  if (!response.ok) {
    throw new Error(`${spec.file}: HTTP ${response.status}`);
  }
  const data = new Uint8Array(await response.arrayBuffer());
  const actual = sha256(data);
  if (actual !== spec.sha256) {
    throw new Error(`${spec.file}: sha256 ${actual} != ${spec.sha256}`);
  }
  const temporary = `${path}.part`;
  await writeFile(temporary, data);
  await rename(temporary, path).catch(async (error) => {
    await rm(temporary, { force: true });
    throw error;
  });
  return 'downloaded';
}

await mkdir(modelsDir(), { recursive: true });
for (const [key, spec] of Object.entries(MODELS)) {
  const status = await download(spec, modelPath(key as keyof typeof MODELS));
  process.stdout.write(
    `${status} ${spec.file} (${spec.licence}, ${spec.source})\n`,
  );
}
