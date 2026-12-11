import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import type { listDevicesRoute } from '../devices.route';
import { listDevices } from '../orm/list-devices';

export const listDevicesHandler: RouteHandler<
  typeof listDevicesRoute,
  AppContext
> = async (c) => c.json({ items: await listDevices() }, 200);
