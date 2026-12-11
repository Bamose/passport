import type { ReactNode } from 'react';

const TONES = {
  plain: 'bg-background',
  muted: 'bg-muted',
  ink: 'dark bg-ink text-foreground',
};

type SectionProps = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  lead: ReactNode;
  tone?: keyof typeof TONES;
  children: ReactNode;
};

export function Section({
  id,
  index,
  kicker,
  title,
  lead,
  tone = 'plain',
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className={`border-border border-t ${TONES[tone]}`}
      id={id}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[12rem_1fr] lg:gap-12">
          <p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.14em] lg:pt-3">
            <span className="text-foreground">{index}</span>
            <span className="mx-2">/</span>
            {kicker}
          </p>
          <div className="max-w-3xl">
            <h2
              className="text-balance font-semibold text-3xl tracking-[-0.02em] sm:text-[2.75rem] sm:leading-[1.1]"
              id={headingId}
            >
              {title}
            </h2>
            <div className="mt-5 max-w-2xl text-pretty text-base text-muted-foreground leading-relaxed sm:text-lg">
              {lead}
            </div>
          </div>
        </div>
        <div className="mt-14 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}
