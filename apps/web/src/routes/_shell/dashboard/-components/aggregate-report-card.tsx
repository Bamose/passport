import { Button } from '@mesob/ui/components/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@mesob/ui/components/card';
import type { CheckListItem } from '@photo-check/contracts';
import { downloadCsv } from '@/lib/download-csv';
import { buildPilotReport, pilotReportCsv } from '@/lib/reporting';

type AggregateReportCardProps = {
  items: CheckListItem[];
  disabled: boolean;
};

function downloadReport(items: CheckListItem[]) {
  const generatedAt = new Date();
  const day = generatedAt.toISOString().slice(0, 10);
  downloadCsv(
    pilotReportCsv(buildPilotReport(items, generatedAt)),
    `photo-check-prototype-aggregate-${day}.csv`,
  );
}

export function AggregateReportCard({
  items,
  disabled,
}: AggregateReportCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Prototype aggregate report</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-start gap-3 text-sm">
        <p>
          The CSV summarizes {items.length} completed server records by
          reference, signature status, outcome, mode and engine version. Timing
          percentiles use the nearest-rank method. Pending device records,
          failed attempts and cancelled checks are excluded.
        </p>
        <p>
          This is a demonstration report and may include simulated results.
          Detection rates, false alarms and biometric accuracy cannot be
          calculated: attack labels, ground truth and eligible denominators are
          not recorded. Policy and trust store versions are on each check.
        </p>
        <Button
          disabled={disabled}
          onClick={() => downloadReport(items)}
          type="button"
          variant="outline"
        >
          Download aggregate CSV
        </Button>
      </CardContent>
    </Card>
  );
}
