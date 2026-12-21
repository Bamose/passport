import { SIGNALS } from '@/components/signal';
import { type DemoCase, demoChecks } from './demo-data';

export function DemoChecks({ item, stage }: { item: DemoCase; stage: number }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/60 text-left text-muted-foreground text-xs">
          <tr>
            <th className="px-4 py-2.5 font-medium" scope="col">
              Check
            </th>
            <th className="px-4 py-2.5 text-right font-medium" scope="col">
              Result
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {demoChecks(item, stage).map((check) => {
            const waiting = check.value === 'Waiting';
            return (
              <tr key={check.label}>
                <td className="px-4 py-2.5">
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`size-2 shrink-0 rounded-full ${waiting ? 'bg-border' : SIGNALS[check.tone].dot}`}
                    />
                    {check.label}
                  </span>
                </td>
                <td
                  className={`whitespace-nowrap px-4 py-2.5 text-right font-medium text-xs ${waiting ? 'text-muted-foreground' : SIGNALS[check.tone].text}`}
                >
                  {check.value}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
