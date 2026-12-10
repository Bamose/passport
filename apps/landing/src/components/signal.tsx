import {
  IconAlertTriangle,
  IconCircleCheck,
  IconCircleDashed,
} from '@tabler/icons-react';

export type SignalTone = 'clear' | 'review' | 'none';

const signals = {
  clear: { icon: IconCircleCheck, className: 'text-clear' },
  review: { icon: IconAlertTriangle, className: 'text-review' },
  none: { icon: IconCircleDashed, className: 'text-muted-foreground' },
};

export function Signal({ tone, label }: { tone: SignalTone; label: string }) {
  const { icon: Icon, className } = signals[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium ${className}`}
    >
      <Icon aria-hidden="true" size={16} />
      <span>{label}</span>
    </span>
  );
}
