import { Card, CardContent } from '@mesob/ui/components/card';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { QueryState } from '@/components/query-state';
import { useDevices } from '@/hooks/use-devices';
import type { Device } from '@/lib/api-types';
import { DeviceSummary } from './-components/device-summary';
import { DevicesTable } from './-components/devices-table';
import { EditDeviceDialog } from './-components/edit-device-dialog';

export const Route = createFileRoute('/_shell/devices/')({
  component: DevicesPage,
});

function DevicesPage() {
  const { data, error, isPending } = useDevices();
  const [editing, setEditing] = useState<Device | null>(null);
  const devices = data?.items ?? [];

  return (
    <>
      <PageHeader
        description="Officer phones that record checks. Suspend a lost phone at once; revoke it when it will not come back."
        title="Devices"
      />
      <DeviceSummary devices={devices} />
      <Card>
        <CardContent>
          <QueryState
            empty="No phones enrolled. A phone enrols itself the first time the app syncs."
            error={error}
            isEmpty={devices.length === 0}
            isPending={isPending}
          >
            <DevicesTable devices={devices} onEdit={setEditing} />
          </QueryState>
        </CardContent>
      </Card>
      {editing ? (
        <EditDeviceDialog device={editing} onClose={() => setEditing(null)} />
      ) : null}
    </>
  );
}
