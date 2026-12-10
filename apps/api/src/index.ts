import { serve } from '@hono/node-server';
import { createApp } from '@/api';
import { env } from '@/lib/env';
import { engineMode } from '@/lib/face-engine';
import { modelsInstalled, warmModels } from '@/lib/face-engine/sessions';
import { pingDatabase } from '@/routes/health/orm/ping-database';

if (env.nodeEnv === 'production') {
  throw new Error(
    'Production is disabled: authentication and a validated face engine are required.',
  );
}

serve(
  { fetch: createApp().fetch, hostname: env.host, port: env.port },
  (info) => {
    console.log(
      `Photo Check API on http://${info.address}:${info.port} (docs: /api/docs, database: ${env.databaseUrl ? 'configured' : 'none'})`,
    );
    pingDatabase().then((database) => console.log(`Database ${database}`));
    const models = modelsInstalled() ? 'installed' : 'missing';
    console.log(`Face engine ${engineMode()} (models ${models})`);
    if (engineMode() === 'onnx' && modelsInstalled()) {
      warmModels()
        .then(() => console.log('Face models loaded'))
        .catch(() => console.log('Face models failed to load'));
    }
  },
);
