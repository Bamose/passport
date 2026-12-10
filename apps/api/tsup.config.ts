import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'download-models': 'scripts/download-models.ts',
  },
  format: ['esm'],
  platform: 'node',
  target: 'node22',
  clean: true,
  noExternal: [
    '@photo-check/contracts',
    /^hono/,
    /^@hono\//,
    /^@scalar\//,
    /^drizzle-orm/,
    /^pg$/,
    /^zod/,
  ],
  external: ['pg-native'],
  banner: {
    js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);",
  },
});
