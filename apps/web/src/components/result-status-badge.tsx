import { Badge } from '@mesob/ui/components/badge';
import type { ResultStatus } from '@photo-check/contracts';
import { statusLabels, statusVariants } from '@/lib/check-labels';

export function ResultStatusBadge({ status }: { status: ResultStatus }) {
  return <Badge variant={statusVariants[status]}>{statusLabels[status]}</Badge>;
}
