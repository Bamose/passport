import { IconArrowRight, IconInfoCircle } from '@tabler/icons-react';
import { LinkButton } from '@/components/link-button';
import { HeroVisual } from './hero-visual';

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="bg-background">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 sm:pt-28 sm:pb-32 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-8">
        <div>
          <p className="flex items-start gap-2 font-medium text-muted-foreground text-sm">
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
            />
            Real-time passport photo checks, built for KAMA Challenge 03
          </p>
          <h1
            className="mt-6 text-balance font-semibold text-5xl leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl"
            id="hero-heading"
          >
            Three photos of one traveller. One clear advisory.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed">
            While the traveller stands at the desk, Photo Check compares the
            photo printed in their passport, the photo signed into its chip and
            their live face. Before the passport is handed back, it tells the
            officer what agrees, what does not and what could not be checked.
            The officer decides.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="#flow" size="lg">
              See how a check works
              <IconArrowRight aria-hidden="true" size={16} />
            </LinkButton>
            <LinkButton href="#status" size="lg" variant="outline">
              What is real today
            </LinkButton>
          </div>
          <p className="mt-8 flex max-w-xl items-start gap-2 text-muted-foreground text-sm">
            <IconInfoCircle
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-review"
              size={16}
            />
            <span>
              Face, liveness and morph engines are being validated: until then
              the scores shown are simulated. Chip reading awaits validation on
              a device.
            </span>
          </p>
        </div>
        <HeroVisual />
      </div>
      <div className="border-border border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-foreground">
            A matching face is only half the question. First, the ways a
            passport photo can be wrong.
          </p>
          <a
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
            href="#threat"
          >
            Start with the threat
            <IconArrowRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
