import { useMutation, useQuery } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { isTransientError } from '@/services/api-request';
import { readAuditLog, verifyAuditChain } from '@/services/audit-log';

export const AUDIT_LOG_KEY = ['audit-log'] as const;

export function useAuditLog({ poll = false }: { poll?: boolean } = {}) {
  const query = useQuery({
    queryKey: AUDIT_LOG_KEY,
    queryFn: readAuditLog,
    refetchInterval: poll ? 5000 : false,
    retry: (count, error) => count < 1 && isTransientError(error),
    staleTime: 0,
  });
  const { refetch } = query;
  useFocusEffect(
    useCallback(() => {
      refetch().catch(() => undefined);
    }, [refetch]),
  );
  return query;
}

export function useVerifyAuditChain() {
  return useMutation({ mutationFn: verifyAuditChain, retry: false });
}
