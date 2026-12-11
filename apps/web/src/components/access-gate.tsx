import { Button } from '@mesob/ui/components/button';
import { Input } from '@mesob/ui/components/input';
import { Label } from '@mesob/ui/components/label';
import { type FormEvent, type ReactNode, useState } from 'react';
import { BrandMark } from '@/components/brand-mark';
import { useAccessKey } from '@/hooks/use-access-key';
import { useKeyRequired } from '@/hooks/use-key-required';
import { accessKey } from '@/lib/access-key';
import { apiUrl } from '@/lib/openapi-client';

async function keyWorks(key: string) {
  const response = await fetch(`${apiUrl}/api/users`, {
    headers: { 'x-api-key': key },
  });
  return response.status !== 401;
}

function SignIn() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (await keyWorks(value.trim())) {
        accessKey.set(value.trim());
      } else {
        setError('This access key was not accepted.');
      }
    } catch {
      setError('Could not reach the PassGuard API. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <form
        className="flex w-full max-w-sm flex-col gap-5 rounded-xl border bg-background p-8"
        onSubmit={submit}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <BrandMark className="size-11" />
          <div>
            <h1 className="text-lg font-semibold">PassGuard console</h1>
            <p className="text-sm text-muted-foreground">
              Enter the access key issued to supervisors.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="access-key">Access key</Label>
          <Input
            autoComplete="current-password"
            autoFocus
            id="access-key"
            onChange={(event) => setValue(event.target.value)}
            type="password"
            value={value}
          />
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
        <Button disabled={!value.trim()} loading={busy} type="submit">
          Sign in
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          The key is kept for this browser tab only.
        </p>
      </form>
    </div>
  );
}

export function AccessGate({ children }: { children: ReactNode }) {
  const key = useAccessKey();
  const probe = useKeyRequired(key === '');
  if (key) {
    return children;
  }
  if (key === null || probe.isPending) {
    return null;
  }
  return probe.data === false ? children : <SignIn />;
}
