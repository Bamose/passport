import { Badge } from '@mesob/ui/components/badge';
import { Section } from '@/components/section';
import { Signal } from '@/components/signal';
import { STAGES, STATUS_COLUMNS } from './status-data';

export function StatusSection() {
  return (
    <Section
      handoff={{
        text: 'Getting from stage A to stage C is joint work, and it starts with real specimens.',
        href: '#next',
        label: 'Next step',
      }}
      id="status"
      index="07"
      kicker="Honest status"
      lead="A working prototype is not evidence of accuracy. Every capability below is listed in the state it is actually in, and the pilot is where each claim gets measured."
      title="What is real today, and what a pilot needs."
    >
      <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-4">
        {STATUS_COLUMNS.map((column) => (
          <li className="border-border border-t pt-6" key={column.title}>
            <h3 className="text-base">
              <Signal label={column.title} tone={column.tone} />
            </h3>
            <ul className="mt-4 space-y-2.5 text-muted-foreground text-sm">
              {column.items.map((item) => (
                <li className="flex gap-2" key={item}>
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <h3 className="mt-24 font-semibold text-xl">The path to a pilot</h3>
      <ol className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-3">
        {STAGES.map((stage) => (
          <li
            className={`border-t-2 pt-5 ${stage.current ? 'border-primary' : 'border-border'}`}
            key={stage.label}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`font-mono text-sm ${stage.current ? 'text-primary' : 'text-muted-foreground'}`}
              >
                Stage {stage.label}
              </span>
              {stage.current ? <Badge variant="outline">Now</Badge> : null}
            </div>
            <p className="mt-3 font-semibold">{stage.title}</p>
            <p className="mt-1.5 text-muted-foreground text-sm leading-relaxed">
              {stage.text}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
