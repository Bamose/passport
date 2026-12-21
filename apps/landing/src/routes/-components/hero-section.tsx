import { IconArrowRight, IconCheck } from '@tabler/icons-react';
import { LinkButton } from '@/components/link-button';
import { CONTAINER } from '@/components/section';
import { HeroVisual } from './hero-visual';

const STRIP = [
  'Printed photo, chip portrait and live face',
  'The officer makes the decision',
  'No images stored on the server',
  'Private deployment planned in Ethiopia',
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="dark relative overflow-hidden bg-ink text-foreground"
    >
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 size-[36rem] rounded-full bg-[#2f6f55]/25 blur-3xl"
      />
      <div
        className={`${CONTAINER} relative grid items-center gap-12 pt-14 pb-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pt-[88px] lg:pb-[76px]`}
      >
        <div className="min-w-0">
          <p className="flex items-center gap-[9px] font-semibold text-[11px] text-hero-soft uppercase leading-[1.5] tracking-[0.16em]">
            <span
              aria-hidden="true"
              className="size-[7px] rounded-full bg-eyebrow-dot"
            />
            Passport photo &amp; identity verification
          </p>
          <h1
            className="mt-6 font-[650] text-hero-text text-[clamp(48px,6.8vw,94px)] leading-[1.04] tracking-[-0.055em] max-[600px]:text-[50px]"
            id="hero-heading"
          >
            Does the passport{' '}
            <span className="text-mint">match the person?</span>
          </h1>
          <p className="my-[25px] max-w-[510px] text-[18px] text-hero-lead leading-[1.6]">
            PassGuard brings the printed passport photo, chip portrait and
            traveller&apos;s live face into one inspection workflow. Officers
            can see what matches and what needs a closer look.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href="#demo" size="lg">
              Try an inspection
              <IconArrowRight aria-hidden="true" size={16} />
            </LinkButton>
            <LinkButton href="#journey" size="lg" variant="outline">
              Follow the journey
            </LinkButton>
          </div>
          <p className="mt-5 max-w-[510px] text-[12px] text-hero-soft leading-[1.6]">
            Android prototype for specimen testing. Document authentication and
            morph detection are in development.
          </p>
        </div>
        <HeroVisual />
      </div>
      <div className="relative border-white/10 border-t">
        <ul
          className={`${CONTAINER} grid gap-x-6 gap-y-3 pt-5 pb-6 text-[12px] text-ink-muted max-[600px]:text-[11px] sm:grid-cols-2 lg:grid-cols-4`}
        >
          {STRIP.map((item) => (
            <li className="flex items-center gap-2.5" key={item}>
              <IconCheck
                aria-hidden="true"
                className="shrink-0 text-mint"
                size={14}
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
