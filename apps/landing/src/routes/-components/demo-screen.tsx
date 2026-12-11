import { IconChevronLeft } from '@tabler/icons-react';
import { SpecimenPhoto } from '@/components/specimen-photo';
import { DEMO_CHECKS, type DemoLight } from './demo-scenarios';
import { DemoStatus } from './demo-status';
import type { DemoState } from './use-demo-loop';

const LIGHTS: Record<DemoLight, { dot: string; text: string; label: string }> =
  {
    pass: { dot: 'bg-clear', text: 'text-clear', label: 'Pass' },
    review: { dot: 'bg-review', text: 'text-review', label: 'Review' },
    fail: { dot: 'bg-fail', text: 'text-fail', label: 'Fail' },
    none: {
      dot: 'border border-muted-foreground',
      text: 'text-muted-foreground',
      label: 'Not checked',
    },
  };

const PROGRESS = { chip: 2, photo: 3, compare: 4, result: 4 };

export function DemoScreen(state: DemoState) {
  const { phase, scenario, revealed, tapped } = state;
  const done = phase === 'result';
  const primary = scenario.verdict === 'clear' ? 'Admit' : 'Refer to secondary';
  const secondary =
    scenario.verdict === 'clear' ? 'Refer to secondary' : 'Admit';
  const flag = (variant: 'print' | 'live') =>
    revealed > 2 && scenario.differs === variant;

  return (
    <>
      <div className="flex items-center justify-between px-4 py-2 text-[13px]">
        <IconChevronLeft
          aria-hidden="true"
          className="max-sm:hidden"
          size={18}
        />
        <span className="font-semibold">{done ? 'Result' : 'New check'}</span>
        <span className="text-muted-foreground text-xs max-sm:hidden">
          Cancel
        </span>
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.12em] sm:hidden">
          {state.scenario.name}
        </span>
      </div>
      <div className="flex gap-1 px-4">
        {[1, 2, 3, 4].map((step) => (
          <span
            className={`h-1 flex-1 rounded-full transition-colors duration-500 ${step <= PROGRESS[phase] ? 'bg-primary' : 'bg-muted'}`}
            key={step}
          />
        ))}
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-4 pt-4">
        <DemoStatus {...state} />
        <div className="flex gap-2">
          <SpecimenPhoto
            differs={scenario.differs === 'print'}
            flagged={flag('print')}
            label="Printed"
            variant="print"
          />
          <SpecimenPhoto empty={phase === 'chip'} label="Chip" variant="chip" />
          <SpecimenPhoto
            differs={scenario.differs === 'live'}
            empty={phase === 'chip' || phase === 'photo'}
            flagged={flag('live')}
            label="Live"
            variant="live"
          />
        </div>
        <div className="rounded-xl border border-border px-3">
          <p className="pt-2 font-semibold text-[11px]">Checks</p>
          <ul className="divide-y divide-border text-[11px]">
            {DEMO_CHECKS.map((check, index) => {
              const shown = index < revealed;
              const light = LIGHTS[scenario.lights[index]];
              return (
                <li className="flex items-center gap-2 py-1.5" key={check}>
                  <span
                    className={`size-2.5 rounded-full ${shown ? light.dot : 'bg-muted'}`}
                  />
                  <span className="flex-1 font-medium">{check}</span>
                  {shown ? (
                    <span className={`animate-demo-in font-bold ${light.text}`}>
                      {light.label}
                    </span>
                  ) : (
                    <span className="h-2 w-10 animate-pulse rounded bg-muted" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div
          className={`mt-auto space-y-1.5 pb-2 transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-30'}`}
        >
          <span
            className={`block rounded-full bg-primary py-2 text-center font-semibold text-[12px] text-primary-foreground transition ${tapped ? 'scale-95 ring-4 ring-primary/25' : ''}`}
          >
            {tapped ? 'Decision recorded' : primary}
          </span>
          <span className="block rounded-full border border-border py-2 text-center font-semibold text-[12px]">
            {secondary}
          </span>
        </div>
      </div>
    </>
  );
}
