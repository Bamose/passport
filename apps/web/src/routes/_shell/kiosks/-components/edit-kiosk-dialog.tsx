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
import { useUpdateKiosk } from '@/hooks/use-kiosks';
import type { Kiosk } from '@/lib/api-types';
import { errorMessage } from '@/lib/error-message';
import { shortId } from '@/lib/format-date';
import { placeText, readPlace } from '@/lib/kiosk-area';
import { AreaFields, type AreaForm } from './area-fields';

const LOCK_OPTIONS = [
  { value: 'on', label: 'On, leaving needs the PIN' },
  { value: 'off', label: 'Off, anyone can leave the app' },
] as const;

type EditKioskDialogProps = { kiosk: Kiosk; onClose: () => void };

export function EditKioskDialog({ kiosk, onClose }: EditKioskDialogProps) {
  const current = kiosk.lockEnabled ? 'on' : 'off';
  const [lock, setLock] = useState<'on' | 'off'>(current);
  const [pin, setPin] = useState('');
  const [area, setArea] = useState<AreaForm>({
    on: kiosk.area ? 'on' : 'off',
    place: placeText(kiosk.area),
    radius: String(kiosk.area?.radiusM ?? 300),
  });
  const place = readPlace(area.place);
  const badPlace = area.on === 'on' && !place;
  const update = useUpdateKiosk();
  const turningOff = lock === 'off' && kiosk.lockEnabled;

  function submit(event: FormEvent) {
    event.preventDefault();
    if (badPlace) {
      return;
    }
    update.mutate(
      {
        params: { path: { id: kiosk.deviceId } },
        body: {
          lockEnabled: lock === 'on',
          pin: pin || undefined,
          area:
            area.on === 'on' && place
              ? { ...place, radiusM: Number(area.radius) }
              : null,
        },
      },
      {
        onSuccess: () => {
          toast.success('Saved. The phone applies it when it connects.');
          onClose();
        },
      },
    );
  }

  return (
    <Dialog onOpenChange={(open) => (open ? null : onClose())} open>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <form
          autoComplete="off"
          className="flex flex-col gap-5"
          onSubmit={submit}
        >
          <DialogHeader>
            <DialogTitle>
              {kiosk.label ?? `Kiosk ${shortId(kiosk.deviceId)}`}
            </DialogTitle>
            <DialogDescription>
              The phone picks up changes when it is online and the app opens, a
              check is saved, or someone opens the PIN screen.
            </DialogDescription>
          </DialogHeader>
          <StatusPicker
            id="kiosk-lock"
            label="Kiosk lock"
            onChange={setLock}
            options={LOCK_OPTIONS}
            value={lock}
          />
          <TextField
            autoComplete="off"
            hint="6 digits. Leave empty to keep the current PIN. Write it down: it cannot be shown again."
            id="kiosk-pin"
            inputMode="numeric"
            label="New exit PIN"
            maxLength={6}
            onChange={(event) => setPin(event.target.value.replace(/\D/g, ''))}
            pattern="\d{6}"
            title="6 digits"
            value={pin}
          />
          <AreaFields onChange={setArea} value={area} />
          {badPlace && area.place ? (
            <p className="text-sm text-destructive">
              Enter the place as two numbers, for example 8.9779, 38.7993.
            </p>
          ) : null}
          {turningOff ? (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              Anyone holding this phone can leave the app until you turn the
              lock on again.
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
              disabled={badPlace}
              loading={update.isPending}
              type="submit"
              variant={turningOff ? 'destructive' : 'default'}
            >
              {turningOff ? 'Turn lock off' : 'Save'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
