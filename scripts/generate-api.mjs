import { execFileSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API_URL = 'http://127.0.0.1:5688';
const FRONTENDS = { web: 'apps/web/src/data' };

const run = (args) =>
  execFileSync('pnpm', args, { cwd: ROOT, stdio: 'inherit' });

async function downloadSpec(url, outputPath) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `${url} returned ${response.status} ${response.statusText}`,
    );
  }
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(
    outputPath,
    `${JSON.stringify(await response.json(), null, 2)}\n`,
  );
}

function generateInProcess(specPath) {
  run([
    'exec',
    'tsx',
    '--tsconfig',
    join(ROOT, 'apps/api/tsconfig.json'),
    join(ROOT, 'scripts/generate-api-document.mts'),
    'api',
    specPath,
  ]);
}

const frontend = process.argv[2];
const dataDir = FRONTENDS[frontend];
if (!dataDir) {
  throw new Error(
    `Usage: generate-api.mjs <${Object.keys(FRONTENDS).join('|')}> [baseUrl]`,
  );
}
const specPath = join(ROOT, dataDir, 'openapi.json');
const typesPath = join(ROOT, dataDir, 'openapi.d.ts');

if (process.env.OPENAPI_IN_PROCESS === '1') {
  generateInProcess(specPath);
} else {
  const base = (process.env.OPENAPI_URL || process.argv[3] || API_URL).replace(
    /\/api\/?$/,
    '',
  );
  try {
    await downloadSpec(`${base}/api/openapi.json`, specPath);
  } catch (error) {
    throw new Error(
      `${error.message}. Start the API with pnpm dev:api or set OPENAPI_IN_PROCESS=1.`,
    );
  }
}
run(['exec', 'openapi-typescript', specPath, '-o', typesPath]);
process.stdout.write(`Generated ${frontend} API types\n`);
