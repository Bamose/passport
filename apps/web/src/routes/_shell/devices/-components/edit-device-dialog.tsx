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
import { StatusPicker } from '@/components/status-picker';
import { TextField } from '@/components/text-field';
import { useUpdateDevice } from '@/hooks/use-devices';
import type { Device } from '@/lib/api-types';
import { errorMessage } from '@/lib/error-message';
import { shortId } from '@/lib/format-date';

type EditableStatus = 'active' | 'suspended' | 'revoked';

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active, can record checks' },
  { value: 'suspended', label: 'Suspended, blocked for now' },
  { value: 'revoked', label: 'Revoked (final)' },
] as const;

const initialStatus = (status: Device['status']): EditableStatus =>
  status === 'pending' ? 'active' : status;

type EditDeviceDialogProps = { device: Device; onClose: () => void };

export function EditDeviceDialog({ device, onClose }: EditDeviceDialogProps) {
  const [label, setLabel] = useState(device.label ?? '');
  const [status, setStatus] = useState(initialStatus(device.status));
  const update = useUpdateDevice();
  const revoking = status === 'revoked';

  function submit(event: FormEvent) {
    event.preventDefault();
    update.mutate(
      {
        params: { path: { id: device.id } },
        body: { status, label: label.trim() || undefined },
      },
      {
        onSuccess: () => {
          toast.success(revoking ? 'Device revoked' : 'Device saved');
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
            <DialogTitle>
              {device.label ?? `Device ${shortId(device.id)}`}
            </DialogTitle>
            <DialogDescription className="font-mono text-xs">
              {device.id}
            </DialogDescription>
          </DialogHeader>
          <TextField
            hint="Where the phone is used, for example Bole T2 counter 4."
            id="device-label"
            label="Label"
            maxLength={80}
            onChange={(event) => setLabel(event.target.value)}
            value={label}
          />
          <StatusPicker
            id="device-status"
            onChange={setStatus}
            options={STATUS_OPTIONS}
            value={status}
          />
          {revoking ? (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              A revoked phone can never record checks again. Its records stay in
              the audit log.
            </p>
          ) : null}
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
              loading={update.isPending}
              type="submit"
              variant={revoking ? 'destructive' : 'default'}
            >
              {revoking ? 'Revoke device' : 'Save'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
