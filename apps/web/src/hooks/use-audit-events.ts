import { $api, defaultEntityQueryOptions } from '@/lib/hooks';

export const AUDIT_PAGE_SIZE = 50;

export function useAuditEvents(page: number, deviceId?: string) {
  return $api.useQuery(
    'get',
    '/api/audit-events',
    {
      params: {
        query: {
          limit: AUDIT_PAGE_SIZE,
          offset: page * AUDIT_PAGE_SIZE,
          deviceId,
        },
      },
    },
    defaultEntityQueryOptions,
  );
}
