import { createRoute, OpenAPIHono } from '@hono/zod-openapi';
import type { AppContext } from '@/types/context';
import { healthHandler } from './handler/health';
import { healthResponseSchema } from './health.schema';

export const healthRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Health'],
  summary: 'Service health',
  responses: {
    200: {
      content: { 'application/json': { schema: healthResponseSchema } },
      description: 'Service is running',
    },
  },
});

const healthRoutes = new OpenAPIHono<AppContext>();

healthRoutes.openapi(healthRoute, healthHandler);

export default healthRoutes;
