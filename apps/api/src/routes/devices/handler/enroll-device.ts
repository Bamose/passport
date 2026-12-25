import type { RouteHandler } from '@hono/zod-openapi';
import { deviceSchema } from '@photo-check/contracts';

import { readDeviceKey } from '@/lib/device-signature';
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
  const { deviceId, publicKey } = c.req.valid('json');
  if (publicKey && !readDeviceKey(publicKey)) {
    return c.json({ error: 'Invalid public key' }, 400);
  }
  const device = await enrollDevice(deviceId, publicKey);
  if (!device) {
    throw new Error('Device enrolment returned no row');
  }
  if (publicKey && device.publicKey !== publicKey) {
    return c.json({ error: 'Device already has a different key' }, 409);
  }
  return c.json(
    deviceSchema.parse({
      ...device,
      simulated: true,
      signedRequests: Boolean(device.publicKey),
    }),
    200,
  );
};
