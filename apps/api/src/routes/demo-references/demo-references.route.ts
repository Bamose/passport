import { createRoute, OpenAPIHono } from '@hono/zod-openapi';
import {
  demoReferenceCompareRequestSchema,
  demoReferenceCompareResponseSchema,
  demoReferenceRequestSchema,
  demoReferenceResponseSchema,
  demoReferenceUnavailableSchema,
} from '@photo-check/contracts';
import { imageBodyLimit } from '@/middlewares/image-body-limit';
import type { AppContext } from '@/types/context';
import { compareDemoReferenceHandler } from './handler/compare-demo-reference';
import { lookupDemoReferenceHandler } from './handler/lookup-demo-reference';

const unavailableResponse = {
  content: {
    'application/json': { schema: demoReferenceUnavailableSchema },
  },
  description: 'Demonstration endpoint disabled in production',
};

export const lookupDemoReferenceRoute = createRoute({
  method: 'post',
  path: '/lookup',
  tags: ['Demonstration'],
  summary: 'Look up an isolated simulated specimen reference',
  description:
    'Demonstration only. No connection to an official record or identity service.',
  request: {
    body: {
      content: { 'application/json': { schema: demoReferenceRequestSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      content: { 'application/json': { schema: demoReferenceResponseSchema } },
      description: 'Synthetic specimen found or not found',
    },
    403: unavailableResponse,
  },
});

export const compareDemoReferenceRoute = createRoute({
  method: 'post',
  path: '/compare',
  tags: ['Demonstration'],
  summary: 'Simulate comparisons against a specimen reference',
  description: 'Returns mock values only; does not perform biometric matching.',
  request: {
    body: {
      content: {
        'application/json': { schema: demoReferenceCompareRequestSchema },
      },
      required: true,
    },
  },
  responses: {
    200: {
      content: {
        'application/json': { schema: demoReferenceCompareResponseSchema },
      },
      description: 'Simulated comparisons or missing specimen',
    },
    403: unavailableResponse,
  },
});

const demoReferencesRoutes = new OpenAPIHono<AppContext>();

demoReferencesRoutes.use('/compare', imageBodyLimit);
demoReferencesRoutes.openapi(
  lookupDemoReferenceRoute,
  lookupDemoReferenceHandler,
);
demoReferencesRoutes.openapi(
  compareDemoReferenceRoute,
  compareDemoReferenceHandler,
);

export default demoReferencesRoutes;
