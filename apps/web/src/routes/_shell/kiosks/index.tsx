import { Card, CardContent } from '@mesob/ui/components/card';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { QueryState } from '@/components/query-state';
import { useKiosks } from '@/hooks/use-kiosks';
import type { Kiosk } from '@/lib/api-types';
import { EditKioskDialog } from './-components/edit-kiosk-dialog';
import { KiosksTable } from './-components/kiosks-table';

export const Route = createFileRoute('/_shell/kiosks/')({
  component: KiosksPage,
});

function KiosksPage() {
  const { data, error, isPending } = useKiosks();
  const [editing, setEditing] = useState<Kiosk | null>(null);
  const kiosks = data?.items ?? [];

  return (
    <>
      <PageHeader
        description="Phones locked to the PassGuard app. Change the PIN that lets someone leave the app, or turn the lock off."
        title="Kiosks"
      />
      <Card>
        <CardContent>
          <QueryState
            empty="No kiosk phones yet. A phone appears here after the Android app connects to the server."
            error={error}
            isEmpty={kiosks.length === 0}
            isPending={isPending}
          >
            <KiosksTable kiosks={kiosks} onEdit={setEditing} />
          </QueryState>
        </CardContent>
      </Card>
      {editing ? (
        <EditKioskDialog kiosk={editing} onClose={() => setEditing(null)} />
      ) : null}
    </>
  );
}
