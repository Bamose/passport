import { Badge } from '@mesob/ui/components/badge';
import { IconFlask } from '@tabler/icons-react';

export function SimulatedBadge({ label = 'Simulated' }: { label?: string }) {
  return (
    <Badge
      className="gap-1 border-review/50 bg-transparent font-mono text-[10px] text-review uppercase tracking-wider"
      variant="outline"
    >
      <IconFlask aria-hidden="true" size={12} />
      {label}
    </Badge>
  );
}
