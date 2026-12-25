import { Badge } from '@mesob/ui/components/badge';
import { Button } from '@mesob/ui/components/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@mesob/ui/components/table';
import type { Kiosk } from '@/lib/api-types';
import { formatDateTime, shortId } from '@/lib/format-date';
import { areaBlocks, areaText } from '@/lib/kiosk-area';
import { lockLabels, lockNote, lockTone, pinText } from '@/lib/kiosk-labels';

type KiosksTableProps = { kiosks: Kiosk[]; onEdit: (kiosk: Kiosk) => void };

export function KiosksTable({ kiosks, onEdit }: KiosksTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Phone</TableHead>
          <TableHead>Lock</TableHead>
          <TableHead>Exit PIN</TableHead>
          <TableHead>Area</TableHead>
          <TableHead>Last seen</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {kiosks.map((kiosk) => (
          <TableRow key={kiosk.deviceId}>
            <TableCell>
              <div className="flex flex-col">
                <span className="font-medium">
                  {kiosk.label ?? 'Unlabelled phone'}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {shortId(kiosk.deviceId)} · v{kiosk.appVersion}
                </span>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-col items-start gap-1">
                <Badge size="sm" variant={lockTone(kiosk)}>
                  {lockLabels[kiosk.lockMode]}
                </Badge>
                <span className="whitespace-normal text-xs text-muted-foreground">
                  {lockNote(kiosk)}
                </span>
                {kiosk.escapeCount > 0 ? (
                  <span className="text-xs text-destructive">
                    Left without the PIN: {kiosk.escapeCount}
                  </span>
                ) : null}
              </div>
            </TableCell>
            <TableCell className="whitespace-normal text-muted-foreground">
              {pinText(kiosk)}
            </TableCell>
            <TableCell
              className={`whitespace-normal ${areaBlocks(kiosk) ? 'text-destructive' : 'text-muted-foreground'}`}
            >
              {areaText(kiosk)}
            </TableCell>
            <TableCell className="whitespace-normal text-muted-foreground">
              {formatDateTime(kiosk.lastSeenAt)}
            </TableCell>
            <TableCell className="text-right">
              <Button
                disabled={kiosk.deviceStatus === 'revoked'}
                onClick={() => onEdit(kiosk)}
                size="sm"
                variant="ghost"
              >
                Manage
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
