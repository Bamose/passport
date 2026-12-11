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
import { Link } from '@tanstack/react-router';
import { StatusBadge } from '@/components/status-badge';
import type { Device } from '@/lib/api-types';
import { formatDate, formatDateTime, shortId } from '@/lib/format-date';

type DevicesTableProps = {
  devices: Device[];
  onEdit: (device: Device) => void;
};

export function DevicesTable({ devices, onEdit }: DevicesTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Device</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Checks</TableHead>
          <TableHead>Last check</TableHead>
          <TableHead>Enrolled</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {devices.map((device) => (
          <TableRow key={device.id}>
            <TableCell>
              <div className="flex flex-col">
                <span className="font-medium">
                  {device.label ?? 'Unlabelled phone'}
                  {device.simulated ? (
                    <Badge className="ml-2" size="xs" variant="outline">
                      Demonstration
                    </Badge>
                  ) : null}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {shortId(device.id)}
                </span>
              </div>
            </TableCell>
            <TableCell>
              <StatusBadge status={device.status} />
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {device.checkCount}
            </TableCell>
            <TableCell className="text-muted-foreground">
              {formatDateTime(device.lastCheckAt)}
            </TableCell>
            <TableCell className="text-muted-foreground">
              {formatDate(device.enrolledAt)}
            </TableCell>
            <TableCell>
              <div className="flex justify-end gap-1">
                <Button
                  render={<Link search={{ deviceId: device.id }} to="/audit" />}
                  size="sm"
                  variant="ghost"
                >
                  Audit
                </Button>
                <Button
                  disabled={device.status === 'revoked'}
                  onClick={() => onEdit(device)}
                  size="sm"
                  variant="ghost"
                >
                  Edit
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
