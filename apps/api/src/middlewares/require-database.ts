import { createMiddleware } from 'hono/factory';

import { isDatabaseConfigured } from '@/db';
import type { AppContext } from '@/types/context';

export const requireDatabase = createMiddleware<AppContext>(async (c, next) => {
  if (!isDatabaseConfigured()) {
    return c.json({ error: 'Database not configured' }, 503);
  }
  await next();
});
