import { Section } from '@/components/section';
import { ConsoleMock } from './console-mock';

const points = [
  {
    title: 'Aggregates first',
    text: 'Checks, advisories needing review, missing trusted references, overrides and referrals, counted across the records officer devices have sent.',
  },
  {
    title: 'Overrides, by reason',
    text: 'Where officers disagree with the advisory, and why. A pattern of overrides is how a weak threshold or a bad capture station shows up.',
  },
  {
    title: 'Versions on every record',
    text: 'Each record names the engine and policy versions that produced it, so a result can be traced to the configuration that made it.',
  },
  {
    title: 'Gaps shown, not hidden',
    text: 'A break in a device chain appears as records not yet received. The aggregate CSV export carries no rows or identifiers.',
  },
];

export function SupervisorSection() {
  return (
    <Section
      handoff={{
        text: 'Those tiles are empty for a reason: the pilot has not run yet. Here is exactly where things stand.',
        href: '#status',
        label: 'What is real today',
      }}
      id="supervisor"
      index="06"
      kicker="Supervisor view"
      lead="The web console turns image-free records into the questions a supervisor actually asks: how often the advisory says review, how often officers disagree, and which configuration produced each result."
      title="Supervisors see patterns, not passports."
    >
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          {points.map((point) => (
            <div className="border-border border-l pl-4" key={point.title}>
              <dt className="font-semibold">{point.title}</dt>
              <dd className="mt-1 text-muted-foreground text-sm leading-relaxed">
                {point.text}
              </dd>
            </div>
          ))}
        </dl>
        <ConsoleMock />
      </div>
    </Section>
  );
}
