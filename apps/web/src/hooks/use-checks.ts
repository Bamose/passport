import { $api, defaultEntityQueryOptions } from '@/lib/hooks';

export const CHECKS_PAGE_SIZE = 50;

export function useChecks(page: number) {
  return $api.useQuery(
    'get',
    '/api/checks',
    {
      params: {
        query: { limit: CHECKS_PAGE_SIZE, offset: page * CHECKS_PAGE_SIZE },
      },
    },
    defaultEntityQueryOptions,
  );
}
