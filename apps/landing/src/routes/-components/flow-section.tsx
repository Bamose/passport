import { useState } from 'react';
import { Section } from '@/components/section';
import { FlowPanel } from './flow-panel';
import { FLOW_STEPS } from './flow-steps';

export function FlowSection() {
  const [active, setActive] = useState(0);
  const step = FLOW_STEPS[active];

  return (
    <Section
      id="flow"
      index="02"
      kicker="How a check works"
      lead="Each step adds one photo of the same traveller and makes one more comparison possible. Each comparison answers one of the four threats, while the traveller is still at the desk."
      tone="muted"
      title="Four steps from passport to advisory."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <ol>
          {FLOW_STEPS.map((item, index) => {
            const selected = index === active;
            const reached = index <= active;
            return (
              <li
                className={`border-l-2 ${selected ? 'border-primary bg-card' : 'border-border'}`}
                key={item.title}
              >
                <button
                  aria-pressed={selected}
                  className="flex w-full gap-4 p-5 text-left"
                  onClick={() => setActive(index)}
                  type="button"
                >
                  <span
                    className={`w-6 shrink-0 pt-1 font-mono text-sm ${reached ? 'text-primary' : 'text-muted-foreground'}`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex flex-col">
                    <span
                      className={`font-semibold text-lg ${selected ? 'text-foreground' : 'text-muted-foreground'}`}
                    >
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-muted-foreground text-sm leading-relaxed">
                      {item.text}
                    </span>
                  </span>
                </button>
                {selected ? (
                  <FlowPanel
                    className="mx-5 mb-5 lg:hidden"
                    id="flow-panel-inline"
                    index={index}
                    step={item}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
        <div aria-live="polite" className="hidden lg:block">
          <FlowPanel
            className="lg:sticky lg:top-24"
            id="flow-panel"
            index={active}
            step={step}
          />
        </div>
      </div>
    </Section>
  );
}
