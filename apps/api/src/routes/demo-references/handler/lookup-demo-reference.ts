import type { RouteHandler } from '@hono/zod-openapi';
import { env } from '@/lib/env';
import type { AppContext } from '@/types/context';
import type { lookupDemoReferenceRoute } from '../demo-references.route';
import { lookupDemoReference } from '../lib/demo-specimens';
import { demoUnavailable } from '../lib/demo-unavailable';

export const lookupDemoReferenceHandler: RouteHandler<
  typeof lookupDemoReferenceRoute,
  AppContext
> = (c) => {
  if (env.nodeEnv === 'production') {
    return c.json(
      demoUnavailable('Simulated specimen lookup is disabled in production.'),
      403,
    );
  }
  return c.json(lookupDemoReference(c.req.valid('json').specimenId), 200);
};
