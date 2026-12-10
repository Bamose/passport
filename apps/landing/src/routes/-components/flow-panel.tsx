import { Signal } from '@/components/signal';
import { FlowDiagram } from './flow-diagram';
import { FLOW_STEPS, type FlowStep } from './flow-steps';

type FlowPanelProps = {
  id: string;
  step: FlowStep;
  index: number;
  className?: string;
};

export function FlowPanel({ id, step, index, className = '' }: FlowPanelProps) {
  return (
    <div
      className={`rounded-xl border border-border bg-card p-5 sm:p-6 ${className}`}
      id={id}
    >
      <p className="font-mono text-muted-foreground text-xs">
        Step {index + 1} of {FLOW_STEPS.length}: {step.title}
      </p>
      <div className="mx-auto mt-4 max-w-sm">
        <FlowDiagram id={`${id}-title`} step={step} />
      </div>
      <dl className="mt-6 space-y-4 border-border border-t pt-5 text-sm">
        <div>
          <dt className="text-muted-foreground">What it catches</dt>
          <dd className="mt-1 text-pretty">{step.catches}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Status today</dt>
          <dd className="mt-1">
            <Signal label={step.status.label} tone={step.status.tone} />
          </dd>
        </div>
      </dl>
    </div>
  );
}
