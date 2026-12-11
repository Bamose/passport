import type { RouteHandler } from '@hono/zod-openapi';

import { approvalErrors } from '@/routes/shared/approval-result';
import type { AppContext } from '@/types/context';
import { approveTrustStoreVersion } from '../orm/approve-trust-store-version';
import { listTrustStoreVersions } from '../orm/list-trust-store-versions';
import type { approveTrustStoreVersionRoute } from '../trust-store-versions.route';

export const approveTrustStoreVersionHandler: RouteHandler<
  typeof approveTrustStoreVersionRoute,
  AppContext
> = async (c) => {
  const { id } = c.req.valid('param');
  const result = await approveTrustStoreVersion(id);
  if (result !== 'approved') {
    const { status, error } = approvalErrors[result];
    return c.json({ error }, status);
  }
  const [item] = await listTrustStoreVersions(id);
  if (!item) {
    throw new Error('Approved trust store version not found');
  }
  return c.json(item, 200);
};
