import { Skeleton } from '@mesob/ui/components/skeleton';
import type { ReactNode } from 'react';
import { errorMessage } from '@/lib/error-message';

type QueryStateProps = {
  isPending: boolean;
  error: unknown;
  isEmpty: boolean;
  empty: ReactNode;
  children: ReactNode;
};

export function QueryState({
  isPending,
  error,
  isEmpty,
  empty,
  children,
}: QueryStateProps) {
  if (error) {
    return (
      <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
        Could not load: {errorMessage(error)}
      </p>
    );
  }
  if (isPending) {
    return (
      <div className="flex flex-col gap-2">
        <Skeleton className="h-10" />
        <Skeleton className="h-10" />
        <Skeleton className="h-10" />
      </div>
    );
  }
  if (isEmpty) {
    return (
      <p className="py-12 text-center text-sm text-muted-foreground">{empty}</p>
    );
  }
  return children;
}
