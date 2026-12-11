import { Button } from '@mesob/ui/components/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@mesob/ui/components/dialog';
import { toast } from '@mesob/ui/components/sonner';
import { type FormEvent, useState } from 'react';
import { RolePicker } from '@/components/role-picker';
import { StatusPicker } from '@/components/status-picker';
import { TextField } from '@/components/text-field';
import { useUpdateUser } from '@/hooks/use-users';
import type { User, UserStatus } from '@/lib/api-types';
import { errorMessage } from '@/lib/error-message';

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'revoked', label: 'Revoked (final)' },
] as const;

type EditUserDialogProps = { user: User; onClose: () => void };

export function EditUserDialog({ user, onClose }: EditUserDialogProps) {
  const [displayName, setDisplayName] = useState(user.displayName);
  const [status, setStatus] = useState<UserStatus>(user.status);
  const [roles, setRoles] = useState(user.roles);
  const update = useUpdateUser();
  const locked = user.system || user.status === 'revoked';

  function submit(event: FormEvent) {
    event.preventDefault();
    const body = locked ? { displayName } : { displayName, status, roles };
    update.mutate(
      { params: { path: { id: user.id } }, body },
      {
        onSuccess: (saved) => {
          toast.success(`${saved.displayName} saved`);
          onClose();
        },
      },
    );
  }

  return (
    <Dialog onOpenChange={(open) => (open ? null : onClose())} open>
      <DialogContent className="sm:max-w-md">
        <form className="flex flex-col gap-5" onSubmit={submit}>
          <DialogHeader>
            <DialogTitle>Edit {user.displayName}</DialogTitle>
            <DialogDescription>
              Sign-in name <span className="font-mono">{user.subject}</span>
              {user.system
                ? '. System account: status and roles are fixed.'
                : '.'}
            </DialogDescription>
          </DialogHeader>
          <TextField
            id="edit-user-name"
            label="Full name"
            onChange={(event) => setDisplayName(event.target.value)}
            required
            value={displayName}
          />
          <StatusPicker
            disabled={locked}
            id="edit-user-status"
            onChange={setStatus}
            options={STATUS_OPTIONS}
            value={status}
          />
          {status === 'revoked' && user.status !== 'revoked' ? (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              Revoking is permanent. The user keeps their records but can never
              sign in again.
            </p>
          ) : null}
          <RolePicker disabled={locked} onChange={setRoles} value={roles} />
          {update.error ? (
            <p className="text-sm text-destructive">
              {errorMessage(update.error)}
            </p>
          ) : null}
          <DialogFooter>
            <Button onClick={onClose} type="button" variant="outline">
              Cancel
            </Button>
            <Button
              disabled={!(displayName.trim() && roles.length)}
              loading={update.isPending}
              type="submit"
              variant={
                status === 'revoked' && !locked ? 'destructive' : 'default'
              }
            >
              {status === 'revoked' && !locked ? 'Revoke user' : 'Save'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
