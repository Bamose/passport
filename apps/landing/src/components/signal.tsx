import {
  IconAlertTriangle,
  IconCircleCheck,
  IconCircleDashed,
  IconCircleX,
} from '@tabler/icons-react';

export type SignalTone = 'clear' | 'review' | 'fail' | 'none';

export const SIGNALS = {
  clear: {
    icon: IconCircleCheck,
    text: 'text-clear',
    dot: 'bg-clear',
    soft: 'bg-clear/12 text-clear',
  },
  review: {
    icon: IconAlertTriangle,
    text: 'text-review',
    dot: 'bg-review',
    soft: 'bg-review/14 text-review',
  },
  fail: {
    icon: IconCircleX,
    text: 'text-fail',
    dot: 'bg-fail',
    soft: 'bg-fail/12 text-fail',
  },
  none: {
    icon: IconCircleDashed,
    text: 'text-muted-foreground',
    dot: 'border border-muted-foreground',
    soft: 'bg-muted text-muted-foreground',
  },
};

export function Signal({ tone, label }: { tone: SignalTone; label: string }) {
  const { icon: Icon, text } = SIGNALS[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 font-medium ${text}`}>
      <Icon aria-hidden="true" className="shrink-0" size={16} />
      <span>{label}</span>
    </span>
  );
}

export function SignalPill({
  tone,
  label,
}: {
  tone: SignalTone;
  label: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-medium text-xs ${SIGNALS[tone].soft}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${SIGNALS[tone].dot}`}
      />
      {label}
    </span>
  );
}
