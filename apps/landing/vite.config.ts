import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  server: { host: '127.0.0.1', port: 5700, strictPort: true },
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
    tailwindcss(),
    tanstackStart({
      router: { routeFileIgnorePattern: '^(-components|_providers)$' },
    }),
    viteReact(),
  ],
});
