import { Card, CardContent } from '@mesob/ui/components/card';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { ChecksTable } from '@/components/checks-table';
import { PageHeader } from '@/components/page-header';
import { PaginationBar } from '@/components/pagination-bar';
import { CHECKS_PAGE_SIZE, useChecks } from '@/hooks/use-checks';
import { errorMessage } from '@/lib/error-message';

export const Route = createFileRoute('/_shell/checks/')({
  component: ChecksPage,
});

function summary(total: number | undefined, isPending: boolean) {
  if (total !== undefined) {
    return `${total} received by the server`;
  }
  return isPending ? 'Loading…' : 'Unavailable';
}

function ChecksPage() {
  const [page, setPage] = useState(0);
  const { data, error, isPending } = useChecks(page);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        description={summary(data?.total, isPending)}
        title="Checks"
      />
      {error ? (
        <p className="text-sm text-destructive">{errorMessage(error)}</p>
      ) : null}
      <Card>
        <CardContent>
          <ChecksTable items={data?.items ?? []} />
        </CardContent>
      </Card>
      <PaginationBar
        hasNext={
          Boolean(data) && (page + 1) * CHECKS_PAGE_SIZE < (data?.total ?? 0)
        }
        hasPrevious={page > 0 && !isPending}
        onChange={setPage}
        page={page}
      />
    </div>
  );
}
