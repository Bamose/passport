import type { Device } from '@/lib/api-types';
import { statusText } from '@/lib/management-labels';

const ORDER = ['active', 'pending', 'suspended', 'revoked'] as const;

export function DeviceSummary({ devices }: { devices: Device[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-4">
      {ORDER.map((status) => (
        <div
          className="flex flex-col gap-1 bg-background px-4 py-3"
          key={status}
        >
          <dt className="text-xs text-muted-foreground">
            {statusText[status]}
          </dt>
          <dd className="text-2xl font-semibold tabular-nums">
            {devices.filter((device) => device.status === status).length}
          </dd>
        </div>
      ))}
    </dl>
  );
}
