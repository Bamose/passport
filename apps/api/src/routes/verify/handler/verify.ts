import type { RouteHandler } from '@hono/zod-openapi';
import { score } from '@/lib/face-engine';
import {
  EngineUnavailableError,
  UnreadableImageError,
} from '@/lib/face-engine/errors';
import type { AppContext } from '@/types/context';
import type { verifyRoute } from '../verify.route';

export const verifyHandler: RouteHandler<
  typeof verifyRoute,
  AppContext
> = async (c) => {
  const body = c.req.valid('json');
  try {
    return c.json(await score(body), 200);
  } catch (error) {
    if (error instanceof UnreadableImageError) {
      return c.json({ error: error.message }, 422);
    }
    if (error instanceof EngineUnavailableError) {
      return c.json({ error: error.message }, 503);
    }
    throw error;
  }
};
