import { IconAlertTriangle, IconFlask } from '@tabler/icons-react';
import { useState } from 'react';
import { Section } from '@/components/section';
import { SIGNALS, SignalPill } from '@/components/signal';
import { PROOF_CHECKS } from './checks-data';

export function ChecksSection() {
  const [active, setActive] = useState(0);
  const check = PROOF_CHECKS[active];

  return (
    <Section
      eyebrow="Inside a check"
      id="checks"
      lead="An officer needs to know whether a check ran, what it compared and whether its result can be trusted yet. This guide contains no measured accuracy results."
      title="See what each result means."
      tone="card"
    >
      <div className="grid gap-4 lg:grid-cols-[19rem_1fr] lg:gap-8">
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1 lg:gap-1">
          {PROOF_CHECKS.map((item, index) => {
            const selected = index === active;
            return (
              <li key={item.title}>
                <button
                  aria-pressed={selected}
                  className={`flex h-full w-full flex-col gap-1 rounded-xl border px-3 py-2.5 text-left transition-colors lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:px-4 lg:py-3 ${selected ? 'border-primary/40 bg-accent' : 'border-border hover:border-primary/30 lg:border-transparent'}`}
                  onClick={() => setActive(index)}
                  type="button"
                >
                  <span className="font-medium text-sm">{item.title}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] ${SIGNALS[item.tone].text}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-1.5 shrink-0 rounded-full ${SIGNALS[item.tone].dot}`}
                    />
                    {item.status}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <article
          aria-live="polite"
          className="rounded-3xl border border-border bg-background p-5 sm:p-8"
          key={active}
        >
          <div className="animate-rise">
            <SignalPill label={check.status} tone={check.tone} />
            <h3 className="mt-4 font-semibold text-2xl tracking-[-0.03em] sm:text-3xl">
              {check.title}
            </h3>
            <p className="mt-3 max-w-2xl text-pretty text-muted-foreground leading-relaxed sm:text-lg">
              {check.meaning}
            </p>
            <dl className="mt-8 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl bg-review/8 p-5">
                <dt className="flex items-center gap-2 font-semibold text-review text-sm">
                  <IconAlertTriangle aria-hidden="true" size={16} />
                  Current limitation
                </dt>
                <dd className="mt-2 text-sm leading-relaxed">{check.limit}</dd>
              </div>
              <div className="rounded-2xl bg-muted p-5">
                <dt className="flex items-center gap-2 font-semibold text-primary text-sm">
                  <IconFlask aria-hidden="true" size={16} />
                  How we plan to test it
                </dt>
                <dd className="mt-2 text-sm leading-relaxed">{check.test}</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </Section>
  );
}
