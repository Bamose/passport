import { createFileRoute } from '@tanstack/react-router';
import { useCheck } from '@/hooks/use-check';
import { errorMessage } from '@/lib/error-message';
import { CheckChipCard } from './-components/check-chip-card';
import { CheckHeader } from './-components/check-header';
import { CheckRecordCard } from './-components/check-record-card';
import { CheckResultsCard } from './-components/check-results-card';

export const Route = createFileRoute('/_shell/checks/$checkId/')({
  component: CheckDetailPage,
});

function CheckDetailPage() {
  const { checkId } = Route.useParams();
  const { data: check, error } = useCheck(checkId);

  if (error) {
    return <p className="text-sm text-destructive">{errorMessage(error)}</p>;
  }
  if (!check) {
    return <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <CheckHeader check={check} />
      <div className="grid gap-6 md:grid-cols-2">
        <CheckResultsCard results={check.results} />
        <CheckChipCard check={check} />
      </div>
      <CheckRecordCard check={check} />
    </div>
  );
}
