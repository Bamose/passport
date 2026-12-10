import { IconDownload, IconLayoutDashboard } from '@tabler/icons-react';
import { SimulatedBadge } from '@/components/simulated-badge';

const tiles = [
  'Checks',
  'Needed review',
  'No verified reference',
  'Officer overrode the advisory',
  'Referred to secondary',
];

const reasons = [
  'Document inspected manually',
  'Identity confirmed with other evidence',
  'Supervisor approved',
  'Equipment or capture problem',
  'Officer concern not shown by the check',
];

export function ConsoleMock() {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-border border-b px-5 py-3">
        <span className="inline-flex items-center gap-2 font-medium text-sm">
          <IconLayoutDashboard aria-hidden="true" size={16} />
          Supervisor console
        </span>
        <SimulatedBadge label="Layout only" />
      </div>
      <div className="space-y-5 p-5 text-sm">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {tiles.map((tile) => (
            <li className="rounded-lg border border-border p-3" key={tile}>
              <p className="text-muted-foreground text-xs leading-snug">
                {tile}
              </p>
              <p className="mt-2 font-mono text-muted-foreground text-xs">
                No pilot data
              </p>
            </li>
          ))}
        </ul>
        <div className="rounded-lg border border-border p-4">
          <p className="font-medium">Overrides by reason</p>
          <ul className="mt-3 space-y-2.5">
            {reasons.map((reason) => (
              <li
                className="grid grid-cols-[1fr_auto] items-center gap-3"
                key={reason}
              >
                <span className="truncate text-muted-foreground text-xs">
                  {reason}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-16 rounded-full bg-muted sm:w-24"
                />
              </li>
            ))}
          </ul>
        </div>
        <p className="inline-flex items-center gap-2 text-muted-foreground text-xs">
          <IconDownload aria-hidden="true" size={14} />
          Aggregate CSV export: counts only, no rows or identifiers
        </p>
      </div>
      <figcaption className="border-border border-t px-5 py-3 text-muted-foreground text-xs">
        Illustrative layout of the prototype console. It shows no pilot data and
        no accuracy figures.
      </figcaption>
    </figure>
  );
}
