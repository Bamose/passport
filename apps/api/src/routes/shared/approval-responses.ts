import { errorResponse } from '@/lib/error-response';

export const approvalErrorResponses = {
  404: errorResponse('Not found'),
  409: errorResponse('Already approved or simulated'),
  503: errorResponse('Database not configured'),
};
