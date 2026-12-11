import { IconCircle, IconCircleDot } from '@tabler/icons-react';
import { Signal } from '@/components/signal';
import { SimulatedBadge } from '@/components/simulated-badge';

const reasons = [
  { label: 'Document inspected manually', selected: true },
  { label: 'Identity confirmed with other evidence', selected: false },
  { label: 'Supervisor approved', selected: false },
  { label: 'Equipment or capture problem', selected: false },
  { label: 'Officer concern not shown by the check', selected: false },
];

export function DecisionCard() {
  return (
    <figure className="rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-border border-b px-5 py-3">
        <span className="font-medium text-sm">Officer decision</span>
        <SimulatedBadge label="Simulated example" />
      </div>
      <div className="space-y-5 p-5 text-sm">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-border p-3">
            <p className="text-muted-foreground text-xs">Advisory</p>
            <p className="mt-1">
              <Signal label="Review" tone="review" />
            </p>
          </div>
          <div className="rounded-lg border border-primary p-3">
            <p className="text-muted-foreground text-xs">Decision</p>
            <p className="mt-1 font-semibold">Admit</p>
          </div>
        </div>
        <div>
          <p className="font-medium">Override reason required</p>
          <ul className="mt-3 space-y-2">
            {reasons.map((reason) => (
              <li
                className={`flex items-center gap-2.5 rounded-md border px-3 py-2 ${reason.selected ? 'border-primary bg-accent' : 'border-border'}`}
                key={reason.label}
              >
                {reason.selected ? (
                  <IconCircleDot
                    aria-hidden="true"
                    className="text-primary"
                    size={16}
                  />
                ) : (
                  <IconCircle
                    aria-hidden="true"
                    className="text-muted-foreground"
                    size={16}
                  />
                )}
                <span>{reason.label}</span>
                {reason.selected ? (
                  <span className="sr-only">(selected)</span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="border-border border-t px-5 py-3 text-muted-foreground text-xs">
        The five reasons shown are the prototype's approved list. The final list
        is agreed for the pilot.
      </figcaption>
    </figure>
  );
}
