import { QueryClient } from '@tanstack/react-query';

const MAX_NETWORK_RETRIES = 2;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      refetchInterval: 15_000,
      retry: (failures, error) =>
        error instanceof Error && failures < MAX_NETWORK_RETRIES,
    },
  },
});
