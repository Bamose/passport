import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@mesob/ui/components/card';
import { createFileRoute } from '@tanstack/react-router';
import { ChecksTable } from '@/components/checks-table';
import { useAllChecks } from '@/hooks/use-all-checks';
import { errorMessage } from '@/lib/error-message';
import { AggregateReportCard } from './-components/aggregate-report-card';
import { DashboardStats } from './-components/dashboard-stats';

const RECENT_LIMIT = 10;

export const Route = createFileRoute('/_shell/dashboard/')({
  component: DashboardPage,
});

function DashboardPage() {
  const { data, error, isPending } = useAllChecks();
  const items = data ?? [];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          All records received by the server, including simulated checks.
          Refreshes every 15 seconds. Records pending on devices are not
          included.
        </p>
      </div>
      {error ? (
        <p className="text-sm text-destructive">
          Could not reach the API: {errorMessage(error)}
        </p>
      ) : null}
      <DashboardStats
        hasData={Boolean(data)}
        isPending={isPending}
        items={items}
      />
      <AggregateReportCard disabled={!data || Boolean(error)} items={items} />
      <Card>
        <CardHeader>
          <CardTitle>Recent checks</CardTitle>
        </CardHeader>
        <CardContent>
          <ChecksTable items={items.slice(0, RECENT_LIMIT)} />
        </CardContent>
      </Card>
    </div>
  );
}
