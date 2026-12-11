import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@mesob/ui/components/table';
import { IconAlertTriangle, IconLink } from '@tabler/icons-react';
import { Link } from '@tanstack/react-router';
import { HashText } from '@/components/hash-text';
import type { AuditEvent } from '@/lib/api-types';
import { formatDateTime, shortId } from '@/lib/format-date';

function ChainCell({ continuous }: { continuous: boolean }) {
  if (continuous) {
    return (
      <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
        <IconLink aria-hidden="true" size={15} />
        Linked
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-sm text-amber-700 dark:text-amber-400">
      <IconAlertTriangle aria-hidden="true" size={15} />
      Gap
    </span>
  );
}

export function AuditTable({ events }: { events: AuditEvent[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Received</TableHead>
          <TableHead>Device</TableHead>
          <TableHead className="text-right">Seq</TableHead>
          <TableHead>Event</TableHead>
          <TableHead>Actor</TableHead>
          <TableHead>Chain</TableHead>
          <TableHead>Hash</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {events.map((event) => (
          <TableRow key={event.id}>
            <TableCell>{formatDateTime(event.receivedAt)}</TableCell>
            <TableCell>
              <Link
                className="font-mono text-xs hover:underline"
                search={{ deviceId: event.deviceId }}
                to="/audit"
              >
                {shortId(event.deviceId)}
              </Link>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {event.sequenceNo}
            </TableCell>
            <TableCell>
              {event.checkId ? (
                <Link
                  className="font-medium hover:underline"
                  params={{ checkId: event.checkId }}
                  to="/checks/$checkId"
                >
                  {event.eventType}
                </Link>
              ) : (
                event.eventType
              )}
            </TableCell>
            <TableCell>{event.actor}</TableCell>
            <TableCell>
              <ChainCell continuous={event.chainContinuous} />
            </TableCell>
            <TableCell>
              <HashText value={event.eventHash} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
