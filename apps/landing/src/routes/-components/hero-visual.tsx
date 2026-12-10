import { IconAlertTriangle } from '@tabler/icons-react';
import { Portrait } from '@/components/portrait';
import { Signal, type SignalTone } from '@/components/signal';
import { SimulatedBadge } from '@/components/simulated-badge';

const portraits = [
  { variant: 'print', label: 'Printed photo' },
  { variant: 'chip', label: 'Chip photo' },
  { variant: 'live', label: 'Live face' },
] as const;

const rows: { label: string; tone: SignalTone; value: string }[] = [
  { label: 'Printed vs chip', tone: 'clear', value: 'Match' },
  { label: 'Chip vs live face', tone: 'clear', value: 'Match' },
  { label: 'Liveness', tone: 'clear', value: 'Live' },
  { label: 'Chip signature', tone: 'review', value: 'Issuer not trusted' },
];

export function HeroVisual() {
  return (
    <figure className="w-full rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-border border-b px-4 py-3 sm:px-5">
        <span className="font-medium text-sm">Check result</span>
        <SimulatedBadge label="Simulated example" />
      </div>
      <div className="space-y-5 p-4 sm:p-5">
        <ul className="grid grid-cols-3 gap-3">
          {portraits.map((portrait) => (
            <li key={portrait.variant}>
              <Portrait variant={portrait.variant} />
              <span className="mt-2 block text-center text-muted-foreground text-xs">
                {portrait.label}
              </span>
            </li>
          ))}
        </ul>
        <dl className="divide-y divide-border rounded-lg border border-border text-sm">
          {rows.map((row) => (
            <div
              className="flex items-center justify-between gap-3 px-3 py-2.5"
              key={row.label}
            >
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="text-right">
                <Signal label={row.value} tone={row.tone} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex gap-3 rounded-lg border border-review/40 bg-review/10 p-3">
          <IconAlertTriangle
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-review"
            size={18}
          />
          <div className="text-sm">
            <p className="font-semibold">Advisory: review</p>
            <p className="mt-1 text-muted-foreground">
              Chip data is signed, but the issuing country certificate is not in
              the trust store.
            </p>
          </div>
        </div>
      </div>
      <figcaption className="border-border border-t px-4 py-3 text-muted-foreground text-xs sm:px-5">
        Illustrative screen with specimen portraits. No real person or biometric
        result.
      </figcaption>
    </figure>
  );
}
