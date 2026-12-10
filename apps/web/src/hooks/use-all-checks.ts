import { useQuery } from '@tanstack/react-query';
import { listAllChecks } from '@/lib/list-all-checks';

export const ALL_CHECKS_QUERY_KEY = ['get', '/api/checks', 'all'] as const;

export function useAllChecks() {
  return useQuery({ queryKey: ALL_CHECKS_QUERY_KEY, queryFn: listAllChecks });
}
