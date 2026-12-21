import { useState } from 'react';
import { Section } from '@/components/section';
import { DemoApp } from './demo-app';
import { DEMO_CASES } from './demo-data';

export function DemoSection() {
  const [selected, setSelected] = useState(0);
  const [stage, setStage] = useState(0);
  const [recorded, setRecorded] = useState(false);

  const choose = (index: number) => {
    setSelected(index);
    setStage(0);
    setRecorded(false);
  };

  return (
    <Section
      eyebrow="Interactive officer app"
      id="demo"
      lead="Pick a fictional case and work through each step. The demo uses scripted outcomes, not live biometric processing, and needs no uploads or personal data."
      title="Take the officer's seat."
      tone="card"
    >
      <div className="grid gap-5 lg:grid-cols-[16rem_1fr] lg:gap-8">
        <div className="min-w-0">
          <p className="mb-3 font-medium text-sm">Select a specimen case</p>
          <ul className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {DEMO_CASES.map((item, index) => (
              <li className="shrink-0 snap-start" key={item.name}>
                <button
                  aria-pressed={selected === index}
                  className={`w-full rounded-xl border px-4 py-2.5 text-left text-sm transition-colors lg:py-3 ${selected === index ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background hover:border-primary/40'}`}
                  onClick={() => choose(index)}
                  type="button"
                >
                  <span className="block whitespace-nowrap font-medium">
                    {item.name}
                  </span>
                  <span
                    className={`hidden text-xs lg:block ${selected === index ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}
                  >
                    {item.desc}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 hidden text-muted-foreground text-xs leading-relaxed lg:block">
            Every case is fictional. Recorded decisions stay in this page
            session and appear in the supervisor workspace.
          </p>
        </div>
        <DemoApp
          item={DEMO_CASES[selected]}
          onRecorded={() => setRecorded(true)}
          onReset={() => choose(selected)}
          onStage={setStage}
          recorded={recorded}
          stage={stage}
        />
      </div>
    </Section>
  );
}
