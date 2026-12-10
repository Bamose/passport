import { createRoute, OpenAPIHono } from '@hono/zod-openapi';
import { deviceSchema, enrollDeviceSchema } from '@photo-check/contracts';
import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import type { AppContext } from '@/types/context';
import { enrollDeviceHandler } from './handler/enroll-device';

export const enrollDeviceRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Demonstration'],
  summary: 'Enrol a demonstration device',
  description:
    'Demonstration only: self-enrolment without approval. Returns 403 in production.',
  request: {
    body: {
      content: { 'application/json': { schema: enrollDeviceSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      content: { 'application/json': { schema: deviceSchema } },
      description: 'Device and its current status',
    },
    403: errorResponse('Disabled in production'),
    503: errorResponse('Database not configured'),
  },
});

const devicesRoutes = new OpenAPIHono<AppContext>();

devicesRoutes.use('*', requireDatabase);
devicesRoutes.openapi(enrollDeviceRoute, enrollDeviceHandler);

export default devicesRoutes;
