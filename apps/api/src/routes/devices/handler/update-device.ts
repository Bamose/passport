import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import type { updateDeviceRoute } from '../devices.route';
import { listDevices } from '../orm/list-devices';
import { updateDevice } from '../orm/update-device';

export const updateDeviceHandler: RouteHandler<
  typeof updateDeviceRoute,
  AppContext
> = async (c) => {
  const { id } = c.req.valid('param');
  const result = await updateDevice(id, c.req.valid('json'));
  if (result === 'notFound') {
    return c.json({ error: 'Device not found' }, 404);
  }
  if (result === 'revoked') {
    return c.json({ error: 'Revoked devices cannot be changed' }, 409);
  }
  const [device] = await listDevices(id);
  if (!device) {
    throw new Error('Updated device not found');
  }
  return c.json(device, 200);
};
