import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@mesob/ui/components/card';
import type { CheckDetail } from '@photo-check/contracts';
import { trustLabels } from '@/lib/check-labels';

export function CheckChipCard({ check }: { check: CheckDetail }) {
  const rows = [
    ['Reference', check.referenceType],
    ['Reference trust', trustLabels[check.referenceTrust]],
    ['Chip signature', trustLabels[check.chipSignatureStatus]],
    ['Chip clone check', check.chipCloneStatus],
    ['Trust store', check.trustStoreVersion ?? 'not used'],
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Chip and reference</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col divide-y">
        {rows.map(([label, value]) => (
          <div className="flex items-center justify-between py-2" key={label}>
            <span className="text-sm">{label}</span>
            <span className="font-mono text-sm">{value}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
