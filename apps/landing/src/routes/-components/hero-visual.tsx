import { PhoneFrame } from '@/components/phone-frame';
import { DEMO_SCENARIOS } from './demo-scenarios';
import { DemoScreen } from './demo-screen';
import { useDemoLoop } from './use-demo-loop';

export function HeroVisual() {
  const demo = useDemoLoop();

  return (
    <figure className="w-full">
      <PhoneFrame>
        <DemoScreen {...demo} />
      </PhoneFrame>
      <fieldset className="mx-auto mt-6 flex max-w-sm flex-wrap justify-center gap-x-3.5 gap-y-1">
        <legend className="sr-only">Demo scenario</legend>
        {DEMO_SCENARIOS.map((scenario, index) => (
          <button
            aria-pressed={index === demo.scenarioIndex}
            className={`border-b-2 py-1 text-xs transition-colors ${index === demo.scenarioIndex ? 'border-foreground font-medium text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            key={scenario.name}
            onClick={() => demo.select(index)}
            type="button"
          >
            {scenario.name}
          </button>
        ))}
      </fieldset>
      <figcaption className="mt-3 text-center text-muted-foreground text-xs">
        Simulated officer app with specimen portraits, looping four scenarios.
      </figcaption>
    </figure>
  );
}
