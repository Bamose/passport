import type { RouteHandler } from '@hono/zod-openapi';

import { approvalErrors } from '@/routes/shared/approval-result';
import type { AppContext } from '@/types/context';
import { approvePolicyVersion } from '../orm/approve-policy-version';
import { listPolicyVersions } from '../orm/list-policy-versions';
import type { approvePolicyVersionRoute } from '../policy-versions.route';

export const approvePolicyVersionHandler: RouteHandler<
  typeof approvePolicyVersionRoute,
  AppContext
> = async (c) => {
  const { id } = c.req.valid('param');
  const result = await approvePolicyVersion(id);
  if (result !== 'approved') {
    const { status, error } = approvalErrors[result];
    return c.json({ error }, status);
  }
  const [item] = await listPolicyVersions(id);
  if (!item) {
    throw new Error('Approved policy version not found');
  }
  return c.json(item, 200);
};
