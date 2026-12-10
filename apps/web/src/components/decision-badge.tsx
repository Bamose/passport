import { Badge } from '@mesob/ui/components/badge';
import type { OfficerDecision } from '@photo-check/contracts';

export function DecisionBadge({ decision }: { decision: OfficerDecision }) {
  return (
    <Badge variant={decision === 'admit' ? 'secondary' : 'destructive'}>
      {decision === 'admit' ? 'Admitted' : 'Referred'}
    </Badge>
  );
}
