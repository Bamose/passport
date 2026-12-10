import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [appName, output] = process.argv.slice(2);
if (!(output && appName === 'api')) {
  throw new Error('Usage: generate-api-document.mts api <output>');
}
const source = join(root, 'apps', appName, 'src');
const load = (path: string) => import(pathToFileURL(join(source, path)).href);
const [api, config] = await Promise.all([
  load('api.ts'),
  load('docs/openapi-config.ts'),
]);
const document = api.createApp().getOpenAPIDocument(config.openApiConfig);
await mkdir(dirname(output), { recursive: true });
await writeFile(output, `${JSON.stringify(document, null, 2)}\n`);
process.stdout.write(`Generated ${appName} OpenAPI document in process\n`);
