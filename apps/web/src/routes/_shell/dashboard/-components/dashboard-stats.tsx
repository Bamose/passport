import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@mesob/ui/components/card';
import type { CheckListItem } from '@photo-check/contracts';
import { EMPTY_VALUE, formatPercent, formatSeconds } from '@/lib/format';
import { percentile } from '@/lib/reporting';

type DashboardStatsProps = {
  items: CheckListItem[];
  isPending: boolean;
  hasData: boolean;
};

function buildStats(items: CheckListItem[]) {
  const total = items.length;
  const times = items.map((item) => item.durationMs);
  const countWhere = (match: (check: CheckListItem) => boolean) =>
    items.filter(match).length;
  return [
    { label: 'Checks', value: String(total) },
    {
      label: 'p50 seconds per check',
      value: formatSeconds(percentile(times, 0.5)),
    },
    {
      label: 'p95 seconds per check',
      value: formatSeconds(percentile(times, 0.95)),
    },
    {
      label: 'Needed review',
      value: formatPercent(
        countWhere((c) => c.advisory === 'review'),
        total,
      ),
    },
    {
      label: 'Referred to secondary',
      value: formatPercent(
        countWhere((c) => c.outcome === 'refer'),
        total,
      ),
    },
    {
      label: 'Officer overrode the advisory',
      value: String(countWhere((c) => c.overridden)),
    },
    {
      label: 'No verified reference',
      value: String(countWhere((c) => c.referenceTrust !== 'verified')),
    },
  ];
}

function displayValue(value: string, isPending: boolean, hasData: boolean) {
  if (isPending) {
    return '…';
  }
  return hasData ? value : EMPTY_VALUE;
}

export function DashboardStats({
  items,
  isPending,
  hasData,
}: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {buildStats(items).map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.label}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold tabular-nums">
              {displayValue(stat.value, isPending, hasData)}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
