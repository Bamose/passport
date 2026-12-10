import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@mesob/ui/components/card';
import { type CheckResult, describeReason } from '@photo-check/contracts';
import { ResultStatusBadge } from '@/components/result-status-badge';
import { kindLabels, kindOrder } from '@/lib/check-labels';

function ResultRow({ result }: { result: CheckResult }) {
  const reason = result.reasonCode ? describeReason(result.reasonCode) : null;
  return (
    <div className="flex flex-col gap-1 py-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm">
          {kindLabels[result.kind]}
          {result.requiredByPolicy ? null : ' (advisory)'}
        </span>
        <ResultStatusBadge status={result.status} />
      </div>
      {reason ? (
        <p className="text-xs text-muted-foreground">
          {reason.en} · {reason.am}
        </p>
      ) : null}
    </div>
  );
}

export function CheckResultsCard({ results }: { results: CheckResult[] }) {
  const sorted = [...results].sort(
    (a, b) => kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind),
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle>Results · ውጤቶች</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col divide-y">
        {sorted.map((result) => (
          <ResultRow key={result.kind} result={result} />
        ))}
      </CardContent>
    </Card>
  );
}
