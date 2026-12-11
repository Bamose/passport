import { Button } from '@mesob/ui/components/button';
import { Card, CardContent } from '@mesob/ui/components/card';
import { IconX } from '@tabler/icons-react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { z } from 'zod';
import { PageHeader } from '@/components/page-header';
import { PaginationBar } from '@/components/pagination-bar';
import { QueryState } from '@/components/query-state';
import { AUDIT_PAGE_SIZE, useAuditEvents } from '@/hooks/use-audit-events';
import { shortId } from '@/lib/format-date';
import { AuditTable } from './-components/audit-table';

const searchSchema = z.object({ deviceId: z.uuid().optional() });

export const Route = createFileRoute('/_shell/audit/')({
  validateSearch: searchSchema,
  component: AuditPage,
});

function AuditPage() {
  const { deviceId } = Route.useSearch();
  const [page, setPage] = useState(0);
  const { data, error, isPending } = useAuditEvents(page, deviceId);
  const events = data?.items ?? [];

  return (
    <>
      <PageHeader
        actions={
          deviceId ? (
            <Button
              leftSection={<IconX aria-hidden="true" size={14} />}
              render={<Link search={{}} to="/audit" />}
              size="sm"
              variant="outline"
            >
              Device {shortId(deviceId)}
            </Button>
          ) : null
        }
        description="Hash-chained events per phone, in the order the server received them. A gap means the phone chained a record the server has not received yet."
        title="Audit log"
      />
      <Card>
        <CardContent>
          <QueryState
            empty="No audit events yet."
            error={error}
            isEmpty={events.length === 0}
            isPending={isPending}
          >
            <AuditTable events={events} />
          </QueryState>
        </CardContent>
      </Card>
      <PaginationBar
        hasNext={(page + 1) * AUDIT_PAGE_SIZE < (data?.total ?? 0)}
        hasPrevious={page > 0}
        onChange={setPage}
        page={page}
      />
    </>
  );
}
