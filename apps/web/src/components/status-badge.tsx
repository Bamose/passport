import { Badge } from '@mesob/ui/components/badge';
import type { DeviceStatus, UserStatus } from '@/lib/api-types';
import { statusText, statusTone } from '@/lib/management-labels';

export function StatusBadge({ status }: { status: UserStatus | DeviceStatus }) {
  return (
    <Badge size="sm" variant={statusTone[status]}>
      {statusText[status]}
    </Badge>
  );
}
