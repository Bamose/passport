import type { RouteHandler } from '@hono/zod-openapi';
import type { AppContext } from '@/types/context';
import type { createCheckRoute } from '../checks.route';
import { sha256Json } from '../lib/canonical-json';
import { isUniqueViolation } from '../lib/is-unique-violation';
import { createCheck } from '../orm/create-check';
import { findCheckByClientId } from '../orm/find-check-by-client-id';
import { findCheckReferences } from '../orm/find-check-references';
import { isDeviceActive } from '../orm/is-device-active';

const CONFLICT = 'Client ID or audit sequence already used; retry later';

export const createCheckHandler: RouteHandler<
  typeof createCheckRoute,
  AppContext
> = async (c) => {
  const record = c.req.valid('json');
  const requestSha256 = sha256Json(record);
  const [existing, deviceActive, refs] = await Promise.all([
    findCheckByClientId(record.clientId),
    isDeviceActive(record.deviceId),
    findCheckReferences(record.engineVersion),
  ]);
  if (existing) {
    if (existing.requestSha256 !== requestSha256) {
      return c.json({ error: CONFLICT }, 409);
    }
    const { id, sequenceNo } = existing;
    return c.json(
      { id, clientId: record.clientId, sequenceNo, duplicate: true },
      200,
    );
  }
  if (!deviceActive) {
    return c.json({ error: 'Device is not enrolled or not active' }, 403);
  }
  if (!refs) {
    return c.json({ error: 'Unknown engine version' }, 400);
  }
  try {
    const saved = await createCheck(record, refs, requestSha256);
    return c.json(
      { ...saved, clientId: record.clientId, duplicate: false },
      201,
    );
  } catch (error) {
    if (isUniqueViolation(error)) {
      return c.json({ error: CONFLICT }, 409);
    }
    throw error;
  }
};
