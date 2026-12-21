import { IconChevronRight } from '@tabler/icons-react';
import { useState } from 'react';
import { Section } from '@/components/section';
import { CHAPTERS } from './journey-data';
import { JourneyPanel } from './journey-panel';

export function JourneySection() {
  const [active, setActive] = useState(0);

  return (
    <Section
      eyebrow="The inspection journey"
      id="journey"
      lead="The photo may look familiar to the officer, but a replaced, altered or morphed portrait is hard to spot by eye. Follow the four checks PassGuard brings to the desk."
      title="A passport arrives at the desk."
    >
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
        <ol className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-1 lg:content-start">
          {CHAPTERS.map((chapter, index) => {
            const selected = index === active;
            return (
              <li key={chapter.title}>
                <button
                  aria-pressed={selected}
                  className={`group flex h-full w-full items-start gap-3 rounded-2xl border p-3 text-left transition-all sm:p-4 lg:items-center lg:p-5 ${selected ? 'border-primary/40 bg-card' : 'border-transparent hover:border-border hover:bg-card/60'}`}
                  onClick={() => setActive(index)}
                  type="button"
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-xs transition-colors sm:size-9 ${selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                  >
                    0{index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-sm leading-snug sm:text-base">
                      {chapter.title}
                    </span>
                    <span className="mt-0.5 block text-muted-foreground text-xs sm:text-sm">
                      {chapter.sub}
                    </span>
                  </span>
                  <IconChevronRight
                    aria-hidden="true"
                    className={`hidden shrink-0 transition-transform lg:block ${selected ? 'translate-x-0.5 text-primary' : 'text-muted-foreground'}`}
                    size={18}
                  />
                </button>
              </li>
            );
          })}
        </ol>
        <JourneyPanel
          index={active}
          onNext={() => setActive((index) => index + 1)}
        />
      </div>
    </Section>
  );
}
