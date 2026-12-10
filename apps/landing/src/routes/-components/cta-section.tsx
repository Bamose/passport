import { IconArrowRight } from '@tabler/icons-react';
import { LinkButton } from '@/components/link-button';
import { supervisorUrl } from '@/lib/env';

export function CtaSection() {
  return (
    <section
      aria-labelledby="next-heading"
      className="bg-ink text-ink-foreground"
      id="next"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-32 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-8">
        <div>
          <p className="font-mono text-ink-muted text-xs uppercase tracking-[0.18em]">
            08 / Next step
          </p>
          <h2
            className="mt-5 text-balance font-semibold text-4xl tracking-tight sm:text-5xl lg:leading-[1.08]"
            id="next-heading"
          >
            Help take Photo Check from prototype to pilot.
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-ink-muted text-lg leading-relaxed">
            The prototype is ready to walk through today, simulations and all.
            Moving to stage B takes genuine specimens, issuer trust material and
            evaluated engines, agreed with the people who run the desks.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <LinkButton href={supervisorUrl} size="lg">
            Open the supervisor console
            <IconArrowRight aria-hidden="true" size={16} />
          </LinkButton>
          <LinkButton
            href="#flow"
            className="border-ink-muted/40 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
            size="lg"
            variant="outline"
          >
            Review how a check works
          </LinkButton>
          <p className="text-ink-muted text-xs">
            The supervisor console runs locally for now.
          </p>
        </div>
      </div>
    </section>
  );
}
