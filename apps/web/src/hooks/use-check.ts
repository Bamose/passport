import { $api } from '@/lib/hooks';

export function useCheck(id: string) {
  return $api.useQuery('get', '/api/checks/{id}', {
    params: { path: { id } },
  });
}
