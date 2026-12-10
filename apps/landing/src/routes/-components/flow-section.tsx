import { useState } from 'react';
import { Section } from '@/components/section';
import { FlowPanel } from './flow-panel';
import { FLOW_STEPS } from './flow-steps';

export function FlowSection() {
  const [active, setActive] = useState(0);
  const step = FLOW_STEPS[active];

  return (
    <Section
      handoff={{
        text: 'The advisory is where the system stops. What happens next belongs to the officer.',
        href: '#control',
        label: 'The officer decides',
      }}
      id="flow"
      index="03"
      kicker="How a check works"
      lead="Each step adds one photo of the same traveller and makes one more comparison possible. Every comparison is designed to return while the traveller is still at the desk, and each one answers one of the four threats."
      title="Four steps from passport to advisory."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <ol>
          {FLOW_STEPS.map((item, index) => {
            const selected = index === active;
            const reached = index <= active;
            return (
              <li
                className={`border-l-2 ${reached ? 'border-primary' : 'border-border'}`}
                key={item.title}
              >
                <button
                  aria-pressed={selected}
                  className="w-full py-5 pr-2 pl-5 text-left sm:pl-6"
                  onClick={() => setActive(index)}
                  type="button"
                >
                  <span className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-xs ${reached ? 'text-primary' : 'text-muted-foreground'}`}
                    >
                      Step {index + 1}
                    </span>
                    <span
                      className={`font-semibold text-lg ${selected ? 'text-foreground' : 'text-muted-foreground'}`}
                    >
                      {item.title}
                    </span>
                  </span>
                  <span className="mt-2 block text-muted-foreground text-sm leading-relaxed">
                    {item.text}
                  </span>
                </button>
                {selected ? (
                  <FlowPanel
                    className="mb-4 ml-5 lg:hidden"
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
