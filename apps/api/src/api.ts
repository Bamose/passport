import { OpenAPIHono } from '@hono/zod-openapi';
import { logger } from 'hono/logger';
import { corsMiddleware } from '@/middlewares/cors-middleware';
import routes from '@/routes';
import type { AppContext } from '@/types/context';
import { openApiConfig } from './docs/openapi-config';
import { scalarHandler } from './docs/scalar-handler';

export function createApp() {
  const app = new OpenAPIHono<AppContext>({
    defaultHook: (result, c) => {
      if (!result.success) {
        return c.json(
          { error: 'Invalid request', issues: result.error.issues },
          400,
        );
      }
    },
  });

  app.use('*', logger());
  app.use('/api/*', corsMiddleware);
  app.doc('/api/openapi.json', openApiConfig);
  app.get('/api/docs', scalarHandler);
  app.route('/api', routes);
  app.onError((error, c) => {
    console.error(error);
    return c.json({ error: 'Internal error' }, 500);
  });

  return app;
}
