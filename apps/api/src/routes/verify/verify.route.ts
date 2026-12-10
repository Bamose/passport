import { createRoute, OpenAPIHono } from '@hono/zod-openapi';
import {
  verifyRequestSchema,
  verifyResponseSchema,
} from '@photo-check/contracts';
import { errorResponse } from '@/lib/error-response';
import { imageBodyLimit } from '@/middlewares/image-body-limit';
import type { AppContext } from '@/types/context';
import { verifyHandler } from './handler/verify';

export const verifyRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Verify'],
  summary: 'Score printed, chip and live portraits',
  description:
    'Compares the three faces and checks liveness. Morph is not scored until an approved model exists. Images are processed in memory and never stored.',
  request: {
    body: {
      content: { 'application/json': { schema: verifyRequestSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      content: { 'application/json': { schema: verifyResponseSchema } },
      description: 'Face scores',
    },
    422: errorResponse('A photo could not be decoded'),
    503: errorResponse('Face models are not installed'),
  },
});

const verifyRoutes = new OpenAPIHono<AppContext>();

verifyRoutes.use('*', imageBodyLimit);
verifyRoutes.openapi(verifyRoute, verifyHandler);

export default verifyRoutes;
