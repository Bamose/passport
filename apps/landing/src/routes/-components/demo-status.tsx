import {
  IconAlertTriangle,
  IconCamera,
  IconCheck,
  IconLoader2,
  IconNfc,
} from '@tabler/icons-react';
import type { DemoState } from './use-demo-loop';

const STEPS = {
  chip: {
    icon: IconNfc,
    title: 'Reading chip',
    note: 'Hold the passport still',
  },
  photo: {
    icon: IconCamera,
    title: 'Capturing face',
    note: 'Looking for a live face',
  },
  compare: {
    icon: IconLoader2,
    title: 'Comparing',
    note: 'Three photos, one traveller',
  },
};

export function DemoStatus({ phase, scenario }: DemoState) {
  if (phase !== 'result') {
    const step = STEPS[phase];
    return (
      <div className="flex flex-col items-center text-center">
        <span className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
          <step.icon
            aria-hidden="true"
            className={phase === 'compare' ? 'animate-spin' : 'animate-pulse'}
            size={24}
          />
        </span>
        <p className="mt-2 font-bold text-lg">{step.title}</p>
        <p className="text-[10px] text-muted-foreground">{step.note}</p>
      </div>
    );
  }
  const clear = scenario.verdict === 'clear';
  return (
    <div className="flex animate-demo-in flex-col items-center text-center">
      <span
        className={`grid size-12 place-items-center rounded-full ${clear ? 'bg-clear/15 text-clear' : 'bg-review/15 text-review'}`}
      >
        {clear ? (
          <IconCheck aria-hidden="true" size={26} />
        ) : (
          <IconAlertTriangle aria-hidden="true" size={24} />
        )}
      </span>
      <p className="mt-2 font-bold text-lg">
        {clear ? 'No concerns found' : 'Review needed'}
      </p>
      <p className="text-[10px] text-muted-foreground">
        {scenario.anchor} · {scenario.seconds} s
      </p>
    </div>
  );
}
