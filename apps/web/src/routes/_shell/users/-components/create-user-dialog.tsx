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
import { TextField } from '@/components/text-field';
import { useCreateUser } from '@/hooks/use-users';
import type { UserRole } from '@/lib/api-types';
import { errorMessage } from '@/lib/error-message';

type CreateUserDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateUserDialog({
  open,
  onOpenChange,
}: CreateUserDialogProps) {
  const [displayName, setDisplayName] = useState('');
  const [subject, setSubject] = useState('');
  const [roles, setRoles] = useState<UserRole[]>(['officer']);
  const create = useCreateUser();

  function close() {
    setDisplayName('');
    setSubject('');
    setRoles(['officer']);
    create.reset();
    onOpenChange(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    create.mutate(
      { body: { displayName, subject, roles } },
      {
        onSuccess: (user) => {
          toast.success(`${user.displayName} added`);
          close();
        },
      },
    );
  }

  return (
    <Dialog
      onOpenChange={(next) => (next ? onOpenChange(true) : close())}
      open={open}
    >
      <DialogContent className="sm:max-w-md">
        <form className="flex flex-col gap-5" onSubmit={submit}>
          <DialogHeader>
            <DialogTitle>Add user</DialogTitle>
            <DialogDescription>
              Officers sign in on the phone, supervisors here. Roles can change
              later.
            </DialogDescription>
          </DialogHeader>
          <TextField
            id="user-name"
            label="Full name"
            onChange={(event) => setDisplayName(event.target.value)}
            required
            value={displayName}
          />
          <TextField
            hint="Lowercase letters, digits, dot, dash. Cannot change later."
            id="user-subject"
            label="Sign-in name"
            onChange={(event) => setSubject(event.target.value.toLowerCase())}
            pattern="[a-z0-9][a-z0-9._\-]+"
            required
            value={subject}
          />
          <RolePicker onChange={setRoles} value={roles} />
          {create.error ? (
            <p className="text-sm text-destructive">
              {errorMessage(create.error)}
            </p>
          ) : null}
          <DialogFooter>
            <Button onClick={close} type="button" variant="outline">
              Cancel
            </Button>
            <Button
              disabled={!(displayName.trim() && subject && roles.length)}
              loading={create.isPending}
              type="submit"
            >
              Add user
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
