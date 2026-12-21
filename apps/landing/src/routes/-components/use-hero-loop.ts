import { useEffect, useState } from 'react';
import { HERO_PHASES, HERO_SCENARIOS, type HeroPhase } from './hero-data';

const TICK_MS = 200;
const TOTAL = HERO_PHASES.reduce((sum, item) => sum + item.ticks, 0);
const ORDER = HERO_PHASES.map((item) => item.phase);

function phaseAt(tick: number): HeroPhase {
  let edge = 0;
  for (const item of HERO_PHASES) {
    edge += item.ticks;
    if (tick < edge) {
      return item.phase;
    }
  }
  return 'advisory';
}

export function useHeroLoop() {
  const [scenario, setScenario] = useState(0);
  const [tick, setTick] = useState(TOTAL - 1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reduce.matches) {
      setTick(0);
      setPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = window.setInterval(() => {
      setTick((current) => {
        if (current + 1 < TOTAL) {
          return current + 1;
        }
        setScenario((index) => (index + 1) % HERO_SCENARIOS.length);
        return 0;
      });
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [playing]);

  const phase = phaseAt(tick);
  const reached = (target: HeroPhase) =>
    ORDER.indexOf(phase) >= ORDER.indexOf(target);

  return {
    scenarioIndex: scenario,
    scenario: HERO_SCENARIOS[scenario],
    phase,
    reached,
    playing,
    toggle: () => setPlaying((value) => !value),
    select: (index: number) => {
      setScenario(index);
      setTick(playing ? 0 : TOTAL - 1);
    },
  };
}

export type HeroLoop = ReturnType<typeof useHeroLoop>;
