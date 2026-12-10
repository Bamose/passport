import type { CheckDetail } from '@photo-check/contracts';
import { Link } from '@tanstack/react-router';
import { DecisionBadge } from '@/components/decision-badge';
import { VerdictBadge } from '@/components/verdict-badge';
import { engineLabel } from '@/lib/engine-label';

export function CheckHeader({ check }: { check: CheckDetail }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          className="text-sm text-muted-foreground hover:underline"
          to="/checks"
        >
          ← Checks
        </Link>
        <h1 className="text-2xl font-semibold">
          {new Date(check.startedAt).toLocaleString()}
        </h1>
        <VerdictBadge verdict={check.advisory} />
        <DecisionBadge decision={check.outcome} />
      </div>
      {check.simulated ? (
        <p className="rounded border p-3 text-sm font-semibold">
          Simulated demonstration record:{' '}
          {engineLabel(check.engineVersion, true)}. These results do not verify
          a person or passport.
        </p>
      ) : null}
    </>
  );
}
