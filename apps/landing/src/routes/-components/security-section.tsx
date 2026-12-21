import { IconArrowUpRight, IconServer } from '@tabler/icons-react';
import { useState } from 'react';
import { LinkButton } from '@/components/link-button';
import { Section } from '@/components/section';
import { apiDocsUrl } from '@/lib/env';
import { ARCHITECTURE, DATA_POINTS } from './security-data';

export function SecuritySection() {
  const [active, setActive] = useState(0);
  const node = ARCHITECTURE[active];

  return (
    <Section
      eyebrow="Security and technology"
      id="security"
      lead="PassGuard is built for private deployment, with separate parts for document reading, biometric checks and inspection records. MRZ text and document numbers never leave the phone, and portraits are scored, not stored."
      title="Keep the evidence under your control."
      tone="ink"
    >
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
        <ol className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {ARCHITECTURE.map((item, index) => {
            const selected = index === active;
            return (
              <li key={item.name}>
                <button
                  aria-pressed={selected}
                  className={`flex h-full w-full flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${selected ? 'border-mint/50 bg-mint/10' : 'border-white/10 hover:border-white/25'}`}
                  onClick={() => setActive(index)}
                  type="button"
                >
                  <span
                    className={`flex size-10 items-center justify-center rounded-xl ${selected ? 'bg-mint text-ink' : 'bg-white/8 text-mint'}`}
                  >
                    <item.icon aria-hidden="true" size={20} stroke={1.6} />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] text-muted-foreground uppercase tracking-[0.14em]">
                      {item.step}
                    </span>
                    <span className="mt-1 block font-semibold">
                      {item.name}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div
          aria-live="polite"
          className="mt-3 grid gap-4 rounded-2xl bg-black/20 p-5 sm:p-6 md:grid-cols-[1fr_auto] md:items-end"
          key={active}
        >
          <div className="animate-rise">
            <p className="font-semibold text-lg">{node.name}</p>
            <p className="mt-2 max-w-3xl text-muted-foreground leading-relaxed">
              {node.text}
            </p>
          </div>
          <p className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full border border-white/10 px-3 py-1.5 text-muted-foreground text-xs md:self-end">
            <IconServer aria-hidden="true" size={14} />
            {node.runs}
          </p>
        </div>
      </div>
      <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {DATA_POINTS.map((point) => (
          <li className="bg-ink p-6" key={point.title}>
            <point.icon
              aria-hidden="true"
              className="text-mint"
              size={22}
              stroke={1.6}
            />
            <h3 className="mt-4 font-semibold">{point.title}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {point.text}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <LinkButton href={apiDocsUrl} variant="outline">
          Explore the API reference
          <IconArrowUpRight aria-hidden="true" size={16} />
        </LinkButton>
      </div>
    </Section>
  );
}
