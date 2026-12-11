import { Badge } from '@mesob/ui/components/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@mesob/ui/components/card';
import { ApprovalCell } from '@/components/approval-cell';
import { HashText } from '@/components/hash-text';
import { useApprovePolicyVersion } from '@/hooks/use-configuration';
import type { PolicyVersion } from '@/lib/api-types';
import { formatDate } from '@/lib/format-date';
import { thresholdLabels } from '@/lib/management-labels';

export function PolicyCard({ policy }: { policy: PolicyVersion }) {
  const approve = useApprovePolicyVersion();
  const thresholds = Object.entries(policy.thresholds);

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <CardTitle className="flex items-center gap-2 font-mono text-base">
            {policy.version}
            {policy.active ? (
              <Badge size="sm" variant="success">
                In use
              </Badge>
            ) : null}
            {policy.simulated ? (
              <Badge size="sm" variant="outline">
                Placeholder thresholds
              </Badge>
            ) : null}
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Created {formatDate(policy.createdAt)} · config{' '}
            <HashText value={policy.configSha256} />
          </p>
        </div>
        <ApprovalCell
          approvedAt={policy.approvedAt}
          approvedBy={policy.approvedBy}
          busy={approve.isPending}
          name={`policy ${policy.version}`}
          onApprove={() =>
            approve.mutateAsync({ params: { path: { id: policy.id } } })
          }
          simulated={policy.simulated}
        />
      </CardHeader>
      <CardContent>
        <dl className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {thresholds.map(([key, value]) => (
            <div
              className="flex flex-col gap-1 bg-background px-4 py-3"
              key={key}
            >
              <dt className="text-xs text-muted-foreground">
                {thresholdLabels[key] ?? key}
              </dt>
              <dd className="text-xl font-semibold tabular-nums">
                {value.toFixed(2)}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
