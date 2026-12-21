import { Button } from '@mesob/ui/components/button';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconInfoCircle,
  IconRotate,
} from '@tabler/icons-react';
import { SignalPill, type SignalTone } from '@/components/signal';
import { DemoChecks } from './demo-checks';
import {
  DEMO_STAGES,
  type DemoCase,
  NEXT_LABELS,
  STAGE_GUIDANCE,
} from './demo-data';
import { DemoDecision } from './demo-decision';
import { DemoEvidence } from './demo-evidence';

type DemoAppProps = {
  caseId: string;
  item: DemoCase;
  stage: number;
  recorded: boolean;
  onStage: (stage: number) => void;
  onRecorded: () => void;
  onReset: () => void;
};

function status(stage: number, recorded: boolean) {
  if (recorded) {
    return { tone: 'clear' as SignalTone, label: 'Recorded' };
  }
  if (stage === 3) {
    return { tone: 'review' as SignalTone, label: 'Review required' };
  }
  if (stage === 0) {
    return { tone: 'none' as SignalTone, label: 'Open' };
  }
  return { tone: 'clear' as SignalTone, label: 'In progress' };
}

function Stepper({ stage }: { stage: number }) {
  return (
    <ol className="flex items-center gap-2 border-border border-b px-4 py-3 sm:px-6">
      {DEMO_STAGES.map((label, index) => {
        const complete = index < stage;
        const current = index === stage;
        return (
          <li
            aria-current={current ? 'step' : undefined}
            className="flex min-w-0 flex-1 items-center gap-2"
            key={label}
          >
            <span
              className={`flex size-6 shrink-0 items-center justify-center rounded-full font-semibold text-[11px] transition-colors ${complete || current ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground'}`}
            >
              {complete ? (
                <IconCheck aria-hidden="true" size={13} />
              ) : (
                index + 1
              )}
            </span>
            <span
              className={`truncate text-xs max-sm:hidden ${current ? 'font-semibold' : 'text-muted-foreground'}`}
            >
              {label}
            </span>
            {index < DEMO_STAGES.length - 1 ? (
              <span
                aria-hidden="true"
                className={`h-px min-w-3 flex-1 ${complete ? 'bg-primary' : 'bg-border'}`}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function DemoApp({
  caseId,
  item,
  stage,
  recorded,
  onStage,
  onRecorded,
  onReset,
}: DemoAppProps) {
  const review = stage === 3;
  const state = status(stage, recorded);

  return (
    <div className="flex min-w-0 flex-col bg-background">
      <div className="flex flex-wrap items-start justify-between gap-3 border-border border-b px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="font-mono text-[11px] text-muted-foreground tracking-[0.08em]">
            {caseId} · Fictional case
          </p>
          <h3 className="mt-1 font-semibold text-lg tracking-tight sm:text-xl">
            {item.name}
          </h3>
          <p className="text-muted-foreground text-sm">{item.desc}</p>
        </div>
        <div className="flex items-center gap-2">
          <SignalPill label={state.label} tone={state.tone} />
          <Button onClick={onReset} size="sm" variant="outline">
            <IconRotate aria-hidden="true" size={15} />
            Reset
          </Button>
        </div>
      </div>
      <Stepper stage={stage} />
      <div className="grid flex-1 gap-6 p-4 sm:p-6 xl:grid-cols-[1fr_1fr]">
        <div className="min-w-0 space-y-4">
          <p className="font-semibold text-muted-foreground text-xs uppercase tracking-[0.08em]">
            Evidence
          </p>
          <DemoEvidence item={item} stage={stage} />
          <div
            aria-live="polite"
            className={`flex gap-3 rounded-xl border p-4 text-sm ${review ? 'border-review/40 bg-review/8' : 'border-border bg-muted/50'}`}
          >
            <IconInfoCircle
              aria-hidden="true"
              className={`mt-0.5 shrink-0 ${review ? 'text-review' : 'text-primary'}`}
              size={17}
            />
            <div>
              <p className="font-semibold">
                {review ? 'Advisory' : `Step ${stage + 1} of 4`}
              </p>
              <p className="mt-1 text-muted-foreground leading-relaxed">
                {review ? item.reason : STAGE_GUIDANCE[stage]}
              </p>
            </div>
          </div>
        </div>
        <div className="min-w-0 space-y-4">
          <p className="font-semibold text-muted-foreground text-xs uppercase tracking-[0.08em]">
            Checks
          </p>
          <DemoChecks item={item} stage={stage} />
          {review ? (
            <DemoDecision
              caseName={item.name}
              key={item.name}
              onRecorded={onRecorded}
              recorded={recorded}
            />
          ) : null}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-border border-t bg-muted/40 px-4 py-3 sm:px-6">
        <Button
          disabled={stage === 0}
          onClick={() => onStage(stage - 1)}
          size="sm"
          variant="outline"
        >
          <IconArrowLeft aria-hidden="true" size={15} />
          Back
        </Button>
        {review ? (
          <span className="text-muted-foreground text-xs">
            Scripted outcomes, no live processing
          </span>
        ) : (
          <Button onClick={() => onStage(stage + 1)} size="sm">
            {NEXT_LABELS[stage]}
            <IconArrowRight aria-hidden="true" size={15} />
          </Button>
        )}
      </div>
    </div>
  );
}
