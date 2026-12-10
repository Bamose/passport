import { readdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const pg = createRequire(join(process.cwd(), 'package.json'))('pg');

const sqlDir = join(import.meta.dirname, '../docs/sql');
const files = (await readdir(sqlDir)).filter((f) => f.endsWith('.sql')).sort();
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });

await client.connect();
try {
  for (const file of files) {
    await client.query(await readFile(join(sqlDir, file), 'utf8'));
    process.stdout.write(`applied ${file}\n`);
  }
} finally {
  await client.end();
}
