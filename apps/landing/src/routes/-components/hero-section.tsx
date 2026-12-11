import { IconArrowRight } from '@tabler/icons-react';
import { LinkButton } from '@/components/link-button';
import { supervisorUrl } from '@/lib/env';
import { HeroFacts } from './hero-facts';
import { HeroVisual } from './hero-visual';

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="bg-background">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:px-8 lg:pb-24">
        <div>
          <p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.14em]">
            Border control / Document inspection
          </p>
          <h1
            className="mt-6 text-balance font-semibold text-[2.75rem] leading-[1.05] tracking-[-0.03em] sm:text-6xl"
            id="hero-heading"
          >
            Verify the passport photo against its chip and its holder.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed">
            PassGuard compares the printed portrait, the portrait signed into
            the chip and the traveller at the desk, then gives the officer one
            advisory with its reasons. The officer makes the decision.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="#flow" size="lg">
              How a check works
              <IconArrowRight aria-hidden="true" size={16} />
            </LinkButton>
            <LinkButton href={supervisorUrl} size="lg" variant="outline">
              Supervisor console
            </LinkButton>
          </div>
        </div>
        <HeroVisual />
      </div>
      <HeroFacts />
    </section>
  );
}
