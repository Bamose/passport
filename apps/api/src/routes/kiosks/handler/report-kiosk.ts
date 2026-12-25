import type { RouteHandler } from '@hono/zod-openapi';

import { getDevice } from '@/routes/shared/get-device';
import type { AppContext } from '@/types/context';
import type { reportKioskRoute } from '../kiosks.route';
import { reportKiosk } from '../orm/report-kiosk';

export const reportKioskHandler: RouteHandler<
  typeof reportKioskRoute,
  AppContext
> = async (c) => {
  const deviceId = c.get('signedDeviceId');
  if (!deviceId) {
    return c.json({ error: 'Kiosk reports must be signed' }, 403);
  }
  const device = await getDevice(deviceId);
  if (!device || device.status === 'revoked') {
    return c.json({ error: 'This device is revoked' }, 403);
  }
  return c.json(await reportKiosk(deviceId, c.req.valid('json')), 200);
};
