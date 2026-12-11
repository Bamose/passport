import { fileURLToPath, URL } from 'node:url';
import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  server: { host: '127.0.0.1', port: 5699, strictPort: true },
  resolve: {
    dedupe: ['react', 'react-dom', '@mesob/ui'],
    alias: [
      {
        find: '@',
        replacement: fileURLToPath(new URL('./src', import.meta.url)),
      },
    ],
  },
  ssr: { noExternal: ['@mesob/ui'] },
  plugins: [
    command === 'build'
      ? cloudflare({ viteEnvironment: { name: 'ssr' } })
      : null,
    tailwindcss(),
    tanstackStart({
      router: { routeFileIgnorePattern: '^(-components|_providers)$' },
    }),
    viteReact(),
  ],
}));
