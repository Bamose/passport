import { Button } from '@mesob/ui/components/button';
import { Card, CardContent } from '@mesob/ui/components/card';
import { IconUserPlus } from '@tabler/icons-react';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { QueryState } from '@/components/query-state';
import { useUsers } from '@/hooks/use-users';
import type { User } from '@/lib/api-types';
import { CreateUserDialog } from './-components/create-user-dialog';
import { EditUserDialog } from './-components/edit-user-dialog';
import { UsersTable } from './-components/users-table';

export const Route = createFileRoute('/_shell/users/')({
  component: UsersPage,
});

function UsersPage() {
  const { data, error, isPending } = useUsers();
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const users = data?.items ?? [];

  return (
    <>
      <PageHeader
        actions={
          <Button
            leftSection={<IconUserPlus aria-hidden="true" size={16} />}
            onClick={() => setCreating(true)}
          >
            Add user
          </Button>
        }
        description="Officers, supervisors, administrators and evaluators. Revoked users keep their records for the audit trail."
        title="Users"
      />
      <Card>
        <CardContent>
          <QueryState
            empty="No users yet."
            error={error}
            isEmpty={users.length === 0}
            isPending={isPending}
          >
            <UsersTable onEdit={setEditing} users={users} />
          </QueryState>
        </CardContent>
      </Card>
      <CreateUserDialog onOpenChange={setCreating} open={creating} />
      {editing ? (
        <EditUserDialog onClose={() => setEditing(null)} user={editing} />
      ) : null}
    </>
  );
}
