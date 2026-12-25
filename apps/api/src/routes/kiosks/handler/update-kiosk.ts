import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import type { updateKioskRoute } from '../kiosks.route';
import { hashPin } from '../lib/kiosk-pin';
import { listKiosks } from '../orm/list-kiosks';
import { updateKiosk } from '../orm/update-kiosk';

export const updateKioskHandler: RouteHandler<
  typeof updateKioskRoute,
  AppContext
> = async (c) => {
  const { id } = c.req.valid('param');
  const { lockEnabled, pin } = c.req.valid('json');
  const [kiosk] = await listKiosks(id);
  if (!kiosk) {
    return c.json({ error: 'Kiosk not found' }, 404);
  }
  if (kiosk.deviceStatus === 'revoked') {
    return c.json({ error: 'Revoked devices cannot be changed' }, 409);
  }
  await updateKiosk(id, lockEnabled, pin ? await hashPin(pin) : undefined);
  const [updated] = await listKiosks(id);
  if (!updated) {
    throw new Error('Updated kiosk not found');
  }
  return c.json(updated, 200);
};
