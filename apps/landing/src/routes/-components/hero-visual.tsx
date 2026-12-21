import { IconPlayerPause, IconPlayerPlay } from '@tabler/icons-react';
import { HERO_SCENARIOS, PHASE_LABELS } from './hero-data';
import { HeroStage } from './hero-stage';
import { useHeroLoop } from './use-hero-loop';

export function HeroVisual() {
  const loop = useHeroLoop();

  return (
    <figure className="relative w-full min-w-0">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-2/40 p-3 pt-12 sm:p-6 sm:pt-14">
        <div
          aria-hidden="true"
          className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/3 size-72 rounded-full bg-mint/10 blur-3xl"
        />
        <p className="absolute top-4 left-4 flex items-center gap-2 font-mono text-[11px] text-ink-muted uppercase sm:left-6">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-mint/60 motion-reduce:hidden" />
            <span className="relative size-2 rounded-full bg-mint" />
          </span>
          {PHASE_LABELS[loop.phase]}
        </p>
        <button
          aria-label={loop.playing ? 'Pause animation' : 'Play animation'}
          className="absolute top-2.5 right-3 inline-flex size-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-white/10 hover:text-mint sm:right-5"
          onClick={loop.toggle}
          type="button"
        >
          {loop.playing ? (
            <IconPlayerPause aria-hidden="true" size={16} />
          ) : (
            <IconPlayerPlay aria-hidden="true" size={16} />
          )}
        </button>
        <div className="relative">
          <HeroStage loop={loop} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-ink-muted text-xs">Case:</span>
        {HERO_SCENARIOS.map((item, index) => (
          <button
            aria-pressed={index === loop.scenarioIndex}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${index === loop.scenarioIndex ? 'border-mint bg-mint/10 text-mint' : 'border-white/15 text-ink-muted hover:border-white/30 hover:text-ink-foreground'}`}
            key={item.name}
            onClick={() => loop.select(index)}
            type="button"
          >
            {item.name}
          </button>
        ))}
      </div>
      <figcaption className="sr-only">
        Animated demonstration with a fictional specimen passport: the MRZ is
        read, the chip portrait is read over NFC, the live face is captured, the
        and the portraits are compared.
      </figcaption>
    </figure>
  );
}
