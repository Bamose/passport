import { createMiddleware } from 'hono/factory';

import { API_KEY_HEADER, keyMatches, OPEN_PATHS } from '@/lib/api-key';
import { env } from '@/lib/env';
import type { AppContext } from '@/types/context';

const isOpen = (method: string, path: string) =>
  method === 'OPTIONS' || OPEN_PATHS.has(path);

export const apiKeyMiddleware = createMiddleware<AppContext>(
  async (c, next) => {
    if (
      env.apiKey &&
      !c.get('signedDeviceId') &&
      !isOpen(c.req.method, c.req.path) &&
      !keyMatches(c.req.header(API_KEY_HEADER), env.apiKey)
    ) {
      return c.json({ error: 'Missing or invalid API key' }, 401);
    }
    await next();
  },
);
