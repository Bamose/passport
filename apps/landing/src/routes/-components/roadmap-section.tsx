import { IconArrowUpRight } from '@tabler/icons-react';
import { Section } from '@/components/section';
import { SIGNALS } from '@/components/signal';
import { MEASURES, ROADMAP } from './roadmap-data';

const REFERENCES = [
  {
    href: 'https://doi.org/10.6028/NIST.IR.8584',
    label: 'NIST morph research',
  },
  { href: 'https://www.icao.int/icao-pkd', label: 'ICAO PKD' },
];

export function RoadmapSection() {
  return (
    <Section
      eyebrow="Product development"
      id="development"
      lead="The prototype brings the inspection workflow together. Before it is used with travellers, each check needs independent testing and the required approvals."
      title="What works today. What comes next."
    >
      <ol className="grid gap-4 md:grid-cols-3">
        {ROADMAP.map((column, index) => (
          <li
            className="relative flex flex-col rounded-3xl border border-border bg-card p-6"
            key={column.title}
          >
            <div className="flex items-center justify-between">
              <span
                className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] ${SIGNALS[column.tone].text}`}
              >
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${SIGNALS[column.tone].dot}`}
                />
                {column.label}
              </span>
              <span className="font-mono text-muted-foreground text-xs">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-4 font-semibold text-xl tracking-tight">
              {column.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-muted-foreground text-sm">
              {column.items.map((item) => (
                <li className="flex gap-2.5" key={item}>
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1 shrink-0 rounded-full bg-current"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <div className="mt-6 overflow-hidden rounded-3xl bg-ink text-ink-foreground">
        <div className="grid gap-px bg-white/10 md:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div className="bg-ink p-6 sm:p-8">
            <p className="font-mono text-[11px] text-mint uppercase tracking-[0.16em]">
              Pilot measures
            </p>
            <p className="mt-3 font-semibold text-2xl tracking-tight">
              Measured, not claimed.
            </p>
            <p className="mt-3 text-ink-muted text-sm leading-relaxed">
              Targets are agreed before testing, on genuine specimens and
              synthetic attacks, with separate development and test sets.
            </p>
          </div>
          {MEASURES.map((measure) => (
            <div className="bg-ink p-6 sm:p-8" key={measure.title}>
              <measure.icon
                aria-hidden="true"
                className="text-mint"
                size={24}
                stroke={1.5}
              />
              <p className="mt-5 font-semibold">{measure.title}</p>
              <p className="mt-2 text-ink-muted text-sm leading-relaxed">
                {measure.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-border p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-3xl text-pretty text-muted-foreground text-sm leading-relaxed">
          <span className="font-semibold text-foreground">
            Why comparison matters.{' '}
          </span>
          A face match alone cannot show a portrait is free of morphing, and
          NIST research supports comparison-based morph detection. Chip
          authentication follows ICAO standards and needs approved issuer trust
          material. These references guide development; they do not validate
          PassGuard.
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">
          {REFERENCES.map((ref) => (
            <a
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-medium text-sm transition-colors hover:border-primary hover:text-primary"
              href={ref.href}
              key={ref.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {ref.label}
              <IconArrowUpRight aria-hidden="true" size={14} />
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
