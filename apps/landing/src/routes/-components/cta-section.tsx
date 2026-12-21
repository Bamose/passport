import { IconArrowRight } from '@tabler/icons-react';
import { LinkButton } from '@/components/link-button';
import { CONTAINER } from '@/components/section';
import { supervisorUrl } from '@/lib/env';

export function CtaSection() {
  return (
    <section
      aria-labelledby="next-heading"
      className="bg-cta py-10 text-cta-ink min-[601px]:py-14"
      id="next"
    >
      <div
        className={`${CONTAINER} flex flex-col items-start justify-between gap-[30px] min-[901px]:flex-row min-[901px]:items-center`}
      >
        <div>
          <p className="flex items-center gap-[9px] font-semibold text-[11px] uppercase leading-[1.5] tracking-[0.16em]">
            <span
              aria-hidden="true"
              className="size-[7px] rounded-full bg-eyebrow-dot"
            />
            Explore PassGuard
          </p>
          <h2
            className="mt-[15px] max-w-[720px] font-[650] text-[clamp(34px,4vw,54px)] leading-[1.04] tracking-[-0.055em]"
            id="next-heading"
          >
            Follow a check from the passport to the inspection record.
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <LinkButton
            className="bg-cta-green text-white hover:bg-cta-green-hover"
            href="#demo"
          >
            Try an inspection
            <IconArrowRight aria-hidden="true" size={16} />
          </LinkButton>
          <LinkButton
            className="border-cta-ink bg-transparent text-cta-ink hover:bg-cta-ghost-hover hover:text-cta-ink"
            href={supervisorUrl}
            variant="outline"
          >
            Supervisor preview
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
