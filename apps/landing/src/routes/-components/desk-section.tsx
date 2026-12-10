import { IconClock, IconLanguage, IconUser } from '@tabler/icons-react';
import { Section } from '@/components/section';

const facts = [
  {
    icon: IconUser,
    title: 'One traveller, one session',
    text: 'A check starts when the passport is handed over and is cleared completely before the next traveller steps up.',
  },
  {
    icon: IconClock,
    title: 'Time is part of the test',
    text: 'Check duration is one of the three measures the pilot is designed to record, next to altered photos detected and false alarms on genuine documents.',
  },
  {
    icon: IconLanguage,
    title: 'One answer, plainly worded',
    text: 'The phone gathers and compares the evidence. The officer reads one advisory with its reasons, in English or Amharic.',
  },
];

export function DeskSection() {
  return (
    <Section
      handoff={{
        text: 'So this is what happens between the handover and the decision.',
        href: '#flow',
        label: 'How a check works',
      }}
      id="desk"
      index="02"
      kicker="At the desk"
      lead="The officer has one traveller in front of them, a queue behind, and procedures that already work. Any help has to fit into that moment without adding a second job."
      title="It all happens in the time it takes to hand over a passport."
    >
      <ol className="grid gap-x-10 gap-y-12 md:grid-cols-3">
        {facts.map((fact, index) => (
          <li className="border-border border-t pt-6" key={fact.title}>
            <div className="flex items-center gap-3 text-foreground">
              <fact.icon aria-hidden="true" size={20} stroke={1.7} />
              <span className="font-mono text-muted-foreground text-xs">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-3 font-semibold text-lg">{fact.title}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {fact.text}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
