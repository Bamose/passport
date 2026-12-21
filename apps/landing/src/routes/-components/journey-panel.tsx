import { Button } from '@mesob/ui/components/button';
import { IconArrowRight, IconTarget } from '@tabler/icons-react';
import { Fragment } from 'react';
import { LinkButton } from '@/components/link-button';
import { CHAPTERS, type Chapter } from './journey-data';

function Tiles({ chapter }: { chapter: Chapter }) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
      {chapter.tiles.map((tile, index) => (
        <Fragment key={tile.label}>
          {index > 0 ? (
            <span
              aria-hidden="true"
              className="relative h-px w-5 bg-border sm:w-10"
            >
              <span className="absolute -top-[3px] size-[7px] animate-flow rounded-full bg-primary motion-reduce:hidden" />
            </span>
          ) : null}
          <div
            className="flex animate-rise flex-col items-center gap-2 rounded-2xl border border-border bg-background px-2 py-4 text-center sm:py-5"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <span
              className={`flex size-10 items-center justify-center rounded-xl sm:size-12 ${tile.tone === 'review' ? 'bg-review/14 text-review' : 'bg-accent text-accent-foreground'}`}
            >
              <tile.icon aria-hidden="true" size={22} stroke={1.6} />
            </span>
            <span className="font-medium text-[11px] leading-tight sm:text-xs">
              {tile.label}
            </span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export function JourneyPanel({
  index,
  onNext,
}: {
  index: number;
  onNext: () => void;
}) {
  const chapter = CHAPTERS[index];
  const last = index === CHAPTERS.length - 1;

  return (
    <div
      aria-live="polite"
      className="flex h-full flex-col rounded-3xl border border-border bg-card p-5 sm:p-8"
    >
      <p className="font-mono text-[11px] text-primary uppercase tracking-[0.16em]">
        Step {index + 1} of {CHAPTERS.length}
      </p>
      <div className="mt-6 rounded-2xl bg-muted p-3 sm:p-6" key={index}>
        <Tiles chapter={chapter} />
      </div>
      <h3 className="mt-7 text-balance font-semibold text-2xl tracking-[-0.03em] sm:text-3xl">
        {chapter.heading}
      </h3>
      <p className="mt-3 text-pretty text-muted-foreground leading-relaxed">
        {chapter.text}
      </p>
      <p className="mt-5 flex gap-3 rounded-xl border border-border border-dashed p-4 text-sm leading-relaxed">
        <IconTarget
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-primary"
          size={18}
        />
        {chapter.catches}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
        <span aria-hidden="true" className="flex gap-1.5">
          {CHAPTERS.map((item, dot) => (
            <span
              className={`h-1.5 rounded-full transition-all ${dot === index ? 'w-6 bg-primary' : 'w-1.5 bg-border'}`}
              key={item.title}
            />
          ))}
        </span>
        {last ? (
          <LinkButton href="#demo" size="sm">
            Try it yourself
            <IconArrowRight aria-hidden="true" size={14} />
          </LinkButton>
        ) : (
          <Button onClick={onNext} size="sm">
            Next step
            <IconArrowRight aria-hidden="true" size={14} />
          </Button>
        )}
      </div>
    </div>
  );
}
