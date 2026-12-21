import { IconSearch } from '@tabler/icons-react';
import { useState } from 'react';
import { BrandMark } from '@/components/brand-mark';
import { Section } from '@/components/section';
import { DemoApp } from './demo-app';
import { DEMO_CASES } from './demo-data';
import { caseRef, DemoQueue } from './demo-queue';

export function DemoSection() {
  const [selected, setSelected] = useState(0);
  const [stage, setStage] = useState(0);
  const [done, setDone] = useState<number[]>([]);

  const choose = (index: number) => {
    setSelected(index);
    setStage(0);
  };

  const reset = () => {
    setStage(0);
    setDone((current) => current.filter((index) => index !== selected));
  };

  return (
    <Section
      eyebrow="Interactive officer app"
      id="demo"
      lead="Pick a fictional case and work through each step. The demo uses scripted outcomes, not live biometric processing, and needs no uploads or personal data."
      title="Take the officer's seat."
      tone="card"
    >
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex h-12 items-center gap-3 bg-ink px-4 text-ink-foreground sm:px-5">
          <BrandMark className="size-6" />
          <span className="font-semibold text-sm">PassGuard Officer</span>
          <span className="hidden truncate text-ink-muted text-xs md:inline">
            / Inspections / Queue /{' '}
            <span className="font-mono text-ink-foreground">
              {caseRef(selected)}
            </span>
          </span>
          <span className="ml-auto hidden h-7 w-52 items-center gap-2 rounded-md bg-white/8 px-2.5 text-ink-muted text-xs lg:flex">
            <IconSearch aria-hidden="true" size={13} />
            Search cases
          </span>
          <span className="ml-auto rounded-md border border-white/15 px-2 py-1 font-mono text-[11px] text-ink-muted lg:ml-0">
            Desk 03
          </span>
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-full bg-mint font-semibold text-[11px] text-ink"
          >
            OA
          </span>
        </div>
        <div className="grid lg:grid-cols-[17rem_1fr]">
          <DemoQueue done={done} onSelect={choose} selected={selected} />
          <DemoApp
            caseId={caseRef(selected)}
            item={DEMO_CASES[selected]}
            onRecorded={() => setDone((current) => [...current, selected])}
            onReset={reset}
            onStage={setStage}
            recorded={done.includes(selected)}
            stage={stage}
          />
        </div>
      </div>
    </Section>
  );
}
