import { useQuery } from '@tanstack/react-query';
import { apiUrl } from '@/lib/openapi-client';

async function keyRequired() {
  const response = await fetch(`${apiUrl}/api/users`);
  return response.status === 401;
}

export function useKeyRequired(enabled: boolean) {
  return useQuery({
    queryKey: ['access', 'key-required'],
    queryFn: keyRequired,
    enabled,
    staleTime: Number.POSITIVE_INFINITY,
    refetchInterval: false,
    retry: false,
  });
}
