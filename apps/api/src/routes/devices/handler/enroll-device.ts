import type { RouteHandler } from '@hono/zod-openapi';
import { deviceSchema } from '@photo-check/contracts';

import { env } from '@/lib/env';
import type { AppContext } from '@/types/context';
import type { enrollDeviceRoute } from '../devices.route';
import { enrollDevice } from '../orm/enroll-device';

export const enrollDeviceHandler: RouteHandler<
  typeof enrollDeviceRoute,
  AppContext
> = async (c) => {
  if (env.nodeEnv === 'production') {
    return c.json({ error: 'Self-enrolment is disabled in production' }, 403);
  }
  const device = await enrollDevice(c.req.valid('json').deviceId);
  if (!device) {
    throw new Error('Device enrolment returned no row');
  }
  return c.json(deviceSchema.parse({ ...device, simulated: true }), 200);
};
