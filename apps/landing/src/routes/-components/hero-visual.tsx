import { IconAlertTriangle, IconNfc } from '@tabler/icons-react';
import { Portrait } from '@/components/portrait';
import { Signal, type SignalTone } from '@/components/signal';
import { SimulatedBadge } from '@/components/simulated-badge';

const portraits = [
  { variant: 'print', label: 'Printed' },
  { variant: 'chip', label: 'Chip' },
  { variant: 'live', label: 'Live' },
] as const;

const rows: { label: string; tone: SignalTone; value: string }[] = [
  { label: 'Printed vs chip', tone: 'clear', value: 'Match' },
  { label: 'Chip vs live face', tone: 'clear', value: 'Match' },
  { label: 'Liveness', tone: 'clear', value: 'Live' },
  { label: 'Chip signature', tone: 'review', value: 'Issuer not anchored' },
  { label: 'Morph', tone: 'none', value: 'Not checked' },
];

export function HeroVisual() {
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div className="dark rounded-[2rem] bg-ink p-2 ring-1 ring-black/10">
        <div className="overflow-hidden rounded-[1.6rem] border border-border bg-card text-card-foreground">
          <div className="flex items-center justify-between gap-3 border-border border-b px-4 py-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-sm">
              <IconNfc aria-hidden="true" className="text-primary" size={16} />
              Check result
            </span>
            <SimulatedBadge label="Example" />
          </div>
          <div className="space-y-4 p-4">
            <ul className="grid grid-cols-3 gap-2.5">
              {portraits.map((portrait) => (
                <li key={portrait.variant}>
                  <Portrait variant={portrait.variant} />
                  <span className="mt-1.5 block text-center text-muted-foreground text-xs">
                    {portrait.label}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="divide-y divide-border rounded-md border border-border text-sm">
              {rows.map((row) => (
                <div
                  className="flex items-center justify-between gap-3 px-3 py-2"
                  key={row.label}
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="text-right">
                    <Signal label={row.value} tone={row.tone} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex gap-3 rounded-md border border-review/40 bg-review/10 p-3">
              <IconAlertTriangle
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-review"
                size={18}
              />
              <div className="text-sm">
                <p className="font-semibold">Advisory: review</p>
                <p className="mt-0.5 text-muted-foreground">
                  The chip is signed, but the issuing country certificate is not
                  in the trust store yet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-muted-foreground text-xs">
        Illustrative screen with specimen portraits. Not a real person or
        result.
      </figcaption>
    </figure>
  );
}
