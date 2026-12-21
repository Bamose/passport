import type { ReactNode } from 'react';

const TONES = {
  paper: 'bg-background',
  card: 'bg-card',
  ink: 'dark bg-ink text-foreground',
};

type SectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  tone?: keyof typeof TONES;
  children: ReactNode;
};

export const CONTAINER =
  'mx-auto w-full max-w-[1284px] px-4 min-[601px]:px-5 min-[901px]:px-8';

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-mono font-medium text-[11px] text-primary uppercase tracking-[0.16em]">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {children}
    </p>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  lead,
  tone = 'paper',
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className={`border-border border-t ${TONES[tone]}`}
      id={id}
    >
      <div className={`${CONTAINER} py-20 sm:py-24 lg:py-28`}>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              className="mt-5 text-balance font-semibold text-[2.15rem] leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-[3.6rem]"
              id={headingId}
            >
              {title}
            </h2>
          </div>
          <div className="text-pretty text-base text-muted-foreground leading-relaxed sm:text-lg">
            {lead}
          </div>
        </div>
        <div className="mt-12 sm:mt-14 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}
