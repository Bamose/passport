import { useEffect, useState } from 'react';
import { DEMO_SCENARIOS } from './demo-scenarios';

const TICK_MS = 500;
const TICKS_PER_SCENARIO = 18;
const COMPARE_START = 5;
const RESULT_START = 9;
const TAP_TICK = 13;

export type DemoPhase = 'chip' | 'photo' | 'compare' | 'result';

function phaseOf(tick: number): DemoPhase {
  if (tick < 3) {
    return 'chip';
  }
  if (tick < COMPARE_START) {
    return 'photo';
  }
  if (tick < RESULT_START) {
    return 'compare';
  }
  return 'result';
}

export function useDemoLoop() {
  const [scenario, setScenario] = useState(0);
  const [tick, setTick] = useState(RESULT_START);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      return;
    }
    setRunning(true);
    setTick(0);
    const timer = window.setInterval(() => {
      setTick((current) => {
        if (current + 1 < TICKS_PER_SCENARIO) {
          return current + 1;
        }
        setScenario((index) => (index + 1) % DEMO_SCENARIOS.length);
        return 0;
      });
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, []);

  const select = (index: number) => {
    setScenario(index);
    setTick(running ? 0 : RESULT_START);
  };

  return {
    scenarioIndex: scenario,
    scenario: DEMO_SCENARIOS[scenario],
    phase: phaseOf(tick),
    revealed: Math.max(0, tick - COMPARE_START + 1),
    tapped: tick >= TAP_TICK,
    select,
  };
}

export type DemoState = ReturnType<typeof useDemoLoop>;
