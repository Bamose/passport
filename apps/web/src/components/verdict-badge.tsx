import { Badge } from '@mesob/ui/components/badge';
import type { Verdict } from '@photo-check/contracts';

export function VerdictBadge({ verdict }: { verdict: Verdict }) {
  return (
    <Badge variant={verdict === 'clear' ? 'success' : 'warning'}>
      {verdict === 'clear' ? 'Clear' : 'Review'}
    </Badge>
  );
}
