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
import { StatusBadge } from '@/components/status-badge';
import type { User } from '@/lib/api-types';
import { formatDateTime } from '@/lib/format-date';
import { roleLabels } from '@/lib/management-labels';

type UsersTableProps = { users: User[]; onEdit: (user: User) => void };

export function UsersTable({ users, onEdit }: UsersTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Roles</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Checks</TableHead>
          <TableHead>Last check</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <div className="flex flex-col">
                <span className="font-medium">
                  {user.displayName}
                  {user.system ? (
                    <Badge className="ml-2" size="xs" variant="outline">
                      System
                    </Badge>
                  ) : null}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {user.subject}
                </span>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-wrap gap-1">
                {user.roles.map((role) => (
                  <Badge key={role} size="sm" variant="secondary">
                    {roleLabels[role]}
                  </Badge>
                ))}
              </div>
            </TableCell>
            <TableCell>
              <StatusBadge status={user.status} />
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {user.checkCount}
            </TableCell>
            <TableCell className="text-muted-foreground">
              {formatDateTime(user.lastCheckAt)}
            </TableCell>
            <TableCell className="text-right">
              <Button onClick={() => onEdit(user)} size="sm" variant="ghost">
                Edit
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
