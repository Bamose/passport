import { IconArrowDown } from '@tabler/icons-react';
import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  lead: ReactNode;
  handoff?: { text: string; href: string; label: string };
  children: ReactNode;
};

export function Section({
  id,
  index,
  kicker,
  title,
  lead,
  handoff,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="border-border border-t"
      id={id}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 font-medium font-mono text-muted-foreground text-xs uppercase tracking-[0.18em]">
            <span className="text-primary">{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            <span>{kicker}</span>
          </p>
          <h2
            className="mt-5 text-balance font-semibold text-4xl tracking-tight sm:text-5xl lg:leading-[1.08]"
            id={headingId}
          >
            {title}
          </h2>
          <div className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground leading-relaxed sm:text-lg">
            {lead}
          </div>
        </div>
        <div className="mt-14 sm:mt-20">{children}</div>
        {handoff ? <Handoff {...handoff} /> : null}
      </div>
    </section>
  );
}

function Handoff({
  text,
  href,
  label,
}: {
  text: string;
  href: string;
  label: string;
}) {
  return (
    <div className="mt-20 flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
      <p className="max-w-2xl text-pretty text-foreground">{text}</p>
      <a
        className="inline-flex shrink-0 items-center gap-2 font-medium text-primary text-sm hover:underline"
        href={href}
      >
        {label}
        <IconArrowDown aria-hidden="true" size={16} />
      </a>
    </div>
  );
}
