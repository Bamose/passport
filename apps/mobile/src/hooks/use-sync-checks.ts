import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AUDIT_LOG_KEY } from '@/hooks/use-audit-log';
import { syncPendingChecks } from '@/services/audit-sync';

export const SYNC_CHECKS_KEY = ['sync-checks'] as const;

export function useSyncChecks() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: SYNC_CHECKS_KEY,
    mutationFn: syncPendingChecks,
    retry: false,
    onSettled: () => queryClient.invalidateQueries({ queryKey: AUDIT_LOG_KEY }),
  });
}
