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
    title: 'Devices, users and approvals',
    text: 'Suspend a lost phone at once, grant or revoke roles, and approve engine, policy and trust store versions. Simulated versions can never be approved.',
  },
  {
    title: 'Gaps shown, not hidden',
    text: 'A break in a device chain appears as records not yet received. The aggregate CSV export carries no rows or identifiers.',
  },
];

export function SupervisorSection() {
  return (
    <Section
      id="supervisor"
      index="06"
      kicker="Supervisor view"
      lead="The console turns image-free records into the questions a supervisor asks, and gives administrators one place to manage the phones, people and configuration behind every check."
      title="Supervisors see patterns, not passports."
    >
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          {points.map((point) => (
            <div
              className="border-primary/40 border-l-2 pl-4"
              key={point.title}
            >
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
