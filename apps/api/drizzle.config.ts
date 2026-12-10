import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  out: './src/db',
  schemaFilter: ['photo_check'],
  introspect: { casing: 'camel' },
  dbCredentials: { url: process.env.DATABASE_URL || '' },
  verbose: true,
  strict: true,
});
