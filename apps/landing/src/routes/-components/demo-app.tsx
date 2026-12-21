import { Button } from '@mesob/ui/components/button';
import {
  IconArrowLeft,
  IconArrowRight,
  IconRotate,
  IconShieldCheck,
} from '@tabler/icons-react';
import { SIGNALS, SignalPill } from '@/components/signal';
import {
  DEMO_STAGES,
  type DemoCase,
  demoChecks,
  NEXT_LABELS,
  STAGE_GUIDANCE,
} from './demo-data';
import { DemoDecision } from './demo-decision';
import { DemoEvidence } from './demo-evidence';

type DemoAppProps = {
  item: DemoCase;
  stage: number;
  recorded: boolean;
  onStage: (stage: number) => void;
  onRecorded: () => void;
  onReset: () => void;
};

export function DemoApp({
  item,
  stage,
  recorded,
  onStage,
  onRecorded,
  onReset,
}: DemoAppProps) {
  const review = stage === 3;

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-border bg-background">
      <div className="flex items-start justify-between gap-4 border-border border-b bg-card px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.16em]">
            Fictional case
          </p>
          <h3 className="mt-1 font-semibold text-lg tracking-tight sm:text-xl">
            {item.name}
          </h3>
          <p className="text-muted-foreground text-sm">{item.desc}</p>
        </div>
        <Button onClick={onReset} size="sm" variant="ghost">
          <IconRotate aria-hidden="true" size={15} />
          <span className="max-sm:sr-only">Reset</span>
        </Button>
      </div>
      <ol className="grid grid-cols-4 gap-1.5 px-4 pt-4 sm:px-6">
        {DEMO_STAGES.map((label, index) => (
          <li
            aria-current={index === stage ? 'step' : undefined}
            className="min-w-0"
            key={label}
          >
            <span
              className={`block h-1 rounded-full transition-colors duration-500 ${index <= stage ? 'bg-primary' : 'bg-border'}`}
            />
            <span
              className={`mt-2 block truncate font-mono text-[10px] uppercase tracking-[0.1em] sm:text-[11px] ${index === stage ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              <span className="max-sm:hidden">0{index + 1} </span>
              {label}
            </span>
          </li>
        ))}
      </ol>
      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[1.05fr_1fr]">
        <div className="min-w-0 space-y-4">
          <DemoEvidence item={item} stage={stage} />
          <div
            aria-live="polite"
            className="rounded-2xl border border-border bg-muted/60 p-4"
          >
            <p className="flex items-center gap-2 font-semibold text-sm">
              <IconShieldCheck
                aria-hidden="true"
                className="text-primary"
                size={17}
              />
              {review ? 'Advisory' : `Step ${stage + 1} of 4`}
              {review ? <SignalPill label="Review" tone="review" /> : null}
            </p>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {review ? item.reason : STAGE_GUIDANCE[stage]}
            </p>
          </div>
        </div>
        <div className="min-w-0 space-y-4">
          <ul className="divide-y divide-border rounded-2xl border border-border bg-card px-4">
            {demoChecks(item, stage).map((check) => (
              <li
                className="flex items-center gap-3 py-2.5 text-sm"
                key={check.label}
              >
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ${check.value === 'Waiting' ? 'bg-border' : SIGNALS[check.tone].dot}`}
                />
                <span className="min-w-0 flex-1 truncate">{check.label}</span>
                <span
                  className={`text-right font-medium text-xs ${check.value === 'Waiting' ? 'text-muted-foreground' : SIGNALS[check.tone].text}`}
                >
                  {check.value}
                </span>
              </li>
            ))}
          </ul>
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
      <div className="flex items-center justify-between gap-3 border-border border-t bg-card px-4 py-3 sm:px-6">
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
            Demo uses scripted outcomes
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
