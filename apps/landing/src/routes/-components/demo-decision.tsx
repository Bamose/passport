import { Button } from '@mesob/ui/components/button';
import { IconCircleCheck } from '@tabler/icons-react';
import { useState } from 'react';
import { OVERRIDE_REASONS } from './demo-data';
import { type DemoRecord, useDemoRecords } from './demo-records';

type Action = DemoRecord['action'];

const ACTIONS: { value: Action; hint: string }[] = [
  { value: 'Refer to secondary', hint: 'Agrees with the advisory' },
  { value: 'Admit', hint: 'Overrides it, needs a reason' },
];

export function DemoDecision({
  caseName,
  onRecorded,
  recorded,
}: {
  caseName: string;
  onRecorded: () => void;
  recorded: boolean;
}) {
  const { add } = useDemoRecords();
  const [action, setAction] = useState<Action | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const needsReason = action === 'Admit';
  const ready = action !== null && (!needsReason || reason !== null);

  if (recorded) {
    return (
      <p className="flex animate-rise items-start gap-2 rounded-xl bg-clear/12 p-3 text-clear text-sm">
        <IconCircleCheck aria-hidden="true" className="shrink-0" size={18} />
        Decision recorded. Open the supervisor workspace below to see it.
      </p>
    );
  }

  return (
    <fieldset className="animate-rise space-y-3">
      <legend className="mb-2 font-semibold text-sm">Officer decision</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {ACTIONS.map((item) => (
          <button
            aria-pressed={action === item.value}
            className={`rounded-xl border p-3 text-left transition-colors ${action === item.value ? 'border-primary bg-accent' : 'border-border hover:border-primary/40'}`}
            key={item.value}
            onClick={() => {
              setAction(item.value);
              setReason(null);
            }}
            type="button"
          >
            <span className="block font-medium text-sm">{item.value}</span>
            <span className="block text-muted-foreground text-xs">
              {item.hint}
            </span>
          </button>
        ))}
      </div>
      {needsReason ? (
        <div className="animate-rise">
          <p className="mb-2 text-muted-foreground text-xs">
            Reason for overriding the advisory
          </p>
          <div className="flex flex-wrap gap-1.5">
            {OVERRIDE_REASONS.map((item) => (
              <button
                aria-pressed={reason === item}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${reason === item ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/40'}`}
                key={item}
                onClick={() => setReason(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <Button
        className="w-full"
        disabled={!ready}
        onClick={() => {
          if (!action) {
            return;
          }
          add({ caseName, action, reason: needsReason ? reason : null });
          onRecorded();
        }}
      >
        Record decision
      </Button>
    </fieldset>
  );
}
