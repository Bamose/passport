import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import * as relations from '@/db/relations';
import * as schema from '@/db/schema';
import { env } from '@/lib/env';

const POOL_IDLE_TIMEOUT_MS = 5 * 60 * 1000;

const createPool = (url: string) =>
  new Pool({
    connectionString: url,
    max: 5,
    idleTimeoutMillis: POOL_IDLE_TIMEOUT_MS,
    keepAlive: true,
  }).on('error', () => undefined);

const connect = (url: string) =>
  drizzle({
    client: createPool(url),
    schema: { ...schema, ...relations },
  });

export type Database = ReturnType<typeof connect>;
export type Transaction = Parameters<Parameters<Database['transaction']>[0]>[0];

let database: Database | null = null;

export const isDatabaseConfigured = () => Boolean(env.databaseUrl);

export async function dbAdmin<T>(
  callback: (db: Database) => Promise<T> | T,
): Promise<T> {
  if (!env.databaseUrl) {
    throw new Error('Missing database connection string');
  }
  database ??= connect(env.databaseUrl);
  return await callback(database);
}

export async function closeDb() {
  await database?.$client.end();
  database = null;
}
