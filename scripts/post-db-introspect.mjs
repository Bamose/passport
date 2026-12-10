import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dbDir = join(process.cwd(), 'src/db');

for (const file of await readdir(dbDir)) {
  if (file.endsWith('.sql') || file === 'meta') {
    await rm(join(dbDir, file), { recursive: true });
  }
}

const schemaPath = join(dbDir, 'schema.ts');
const schema = await readFile(schemaPath, 'utf8');
await writeFile(
  schemaPath,
  schema
    .split('\n')
    .filter((line) => !line.trim().startsWith('//'))
    .join('\n'),
);
