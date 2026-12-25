import { OpenAPIHono } from '@hono/zod-openapi';
import { logger } from 'hono/logger';
import { API_KEY_HEADER } from '@/lib/api-key';
import { apiKeyMiddleware } from '@/middlewares/api-key-middleware';
import { corsMiddleware } from '@/middlewares/cors-middleware';
import { deviceSignatureMiddleware } from '@/middlewares/device-signature-middleware';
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
  app.post('/api/checks', deviceSignatureMiddleware);
  app.post('/api/kiosks/report', deviceSignatureMiddleware);
  app.use('/api/*', apiKeyMiddleware);
  app.openAPIRegistry.registerComponent('securitySchemes', 'apiKey', {
    type: 'apiKey',
    in: 'header',
    name: API_KEY_HEADER,
  });
  app.doc('/api/openapi.json', openApiConfig);
  app.get('/api/docs', scalarHandler);
  app.route('/api', routes);
  app.onError((error, c) => {
    console.error(error);
    return c.json({ error: 'Internal error' }, 500);
  });

  return app;
}
