import { createRoute, OpenAPIHono } from '@hono/zod-openapi';
import {
  checkDetailSchema,
  checkListResponseSchema,
  createCheckResponseSchema,
  createCheckSchema,
} from '@photo-check/contracts';
import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import type { AppContext } from '@/types/context';
import { checkIdParamSchema, listChecksQuerySchema } from './checks.schema';
import { createCheckHandler } from './handler/create-check';
import { getCheckHandler } from './handler/get-check';
import { listChecksHandler } from './handler/list-checks';

const created = (description: string) => ({
  content: { 'application/json': { schema: createCheckResponseSchema } },
  description,
});

export const createCheckRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Checks'],
  summary: 'Record a completed check and officer decision',
  description:
    'Stores an image-free record, per-check results, the decision and an audit event. Scores and document references are verified, never stored. Idempotent on clientId.',
  request: {
    body: {
      content: { 'application/json': { schema: createCheckSchema } },
      required: true,
    },
  },
  responses: {
    200: created('Already recorded (retry)'),
    201: created('Recorded'),
    400: errorResponse('Invalid or inconsistent record'),
    403: errorResponse('Device not enrolled or not active'),
    409: errorResponse('Client ID reused for a different record'),
    503: errorResponse('Database not configured'),
  },
});

export const listChecksRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Checks'],
  summary: 'List checks',
  request: { query: listChecksQuerySchema },
  responses: {
    200: {
      content: { 'application/json': { schema: checkListResponseSchema } },
      description: 'Checks, newest first',
    },
    503: errorResponse('Database not configured'),
  },
});

export const getCheckRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Checks'],
  summary: 'Get a check with results, decision and audit event',
  request: { params: checkIdParamSchema },
  responses: {
    200: {
      content: { 'application/json': { schema: checkDetailSchema } },
      description: 'Check',
    },
    404: errorResponse('Not found'),
    503: errorResponse('Database not configured'),
  },
});

const checksRoutes = new OpenAPIHono<AppContext>();

checksRoutes.use('*', requireDatabase);
checksRoutes.openapi(createCheckRoute, createCheckHandler);
checksRoutes.openapi(listChecksRoute, listChecksHandler);
checksRoutes.openapi(getCheckRoute, getCheckHandler);

export default checksRoutes;
