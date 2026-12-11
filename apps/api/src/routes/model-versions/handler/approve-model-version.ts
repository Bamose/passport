import type { RouteHandler } from '@hono/zod-openapi';

import { approvalErrors } from '@/routes/shared/approval-result';
import type { AppContext } from '@/types/context';
import type { approveModelVersionRoute } from '../model-versions.route';
import { approveModelVersion } from '../orm/approve-model-version';
import { listModelVersions } from '../orm/list-model-versions';

export const approveModelVersionHandler: RouteHandler<
  typeof approveModelVersionRoute,
  AppContext
> = async (c) => {
  const { id } = c.req.valid('param');
  const result = await approveModelVersion(id);
  if (result !== 'approved') {
    const { status, error } = approvalErrors[result];
    return c.json({ error }, status);
  }
  const [model] = await listModelVersions(id);
  if (!model) {
    throw new Error('Approved model version not found');
  }
  return c.json(model, 200);
};
