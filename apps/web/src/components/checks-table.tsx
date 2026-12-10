import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@mesob/ui/components/table';
import type { CheckListItem } from '@photo-check/contracts';
import { Link } from '@tanstack/react-router';

import { DecisionBadge } from '@/components/decision-badge';
import { VerdictBadge } from '@/components/verdict-badge';
import { trustLabels } from '@/lib/check-labels';
import { engineLabel } from '@/lib/engine-label';

export function ChecksTable({ items }: { items: CheckListItem[] }) {
  if (items.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        No checks yet. Complete a check in the mobile app.
      </p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Started</TableHead>
          <TableHead>Mode</TableHead>
          <TableHead>Reference</TableHead>
          <TableHead>Advisory</TableHead>
          <TableHead>Decision</TableHead>
          <TableHead>Engine</TableHead>
          <TableHead className="text-right">Seconds</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((check) => (
          <TableRow key={check.id}>
            <TableCell>
              <Link
                className="font-medium hover:underline"
                params={{ checkId: check.id }}
                to="/checks/$checkId"
              >
                {new Date(check.startedAt).toLocaleString()}
              </Link>
            </TableCell>
            <TableCell>{check.mode}</TableCell>
            <TableCell className="text-muted-foreground">
              {check.referenceType} · {trustLabels[check.referenceTrust]}
            </TableCell>
            <TableCell>
              <VerdictBadge verdict={check.advisory} />
            </TableCell>
            <TableCell>
              <DecisionBadge decision={check.outcome} />
              {check.overridden ? ' override' : null}
            </TableCell>
            <TableCell>
              {engineLabel(check.engineVersion, check.simulated)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {(check.durationMs / 1000).toFixed(1)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
