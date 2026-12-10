import {
  IconAlertTriangle,
  IconMessage2Check,
  IconScale,
} from '@tabler/icons-react';
import { Section } from '@/components/section';
import { DecisionCard } from './decision-card';

const rules = [
  {
    icon: IconScale,
    title: 'Clear or review, never reject',
    text: 'The advisory has two values. The officer records the decision, admit or refer, under the procedures already in place.',
  },
  {
    icon: IconMessage2Check,
    title: 'Disagree, with a reason',
    text: 'When the decision differs from the advisory, the officer picks a reason from an approved list. Overriding is allowed. Overriding silently is not.',
  },
  {
    icon: IconAlertTriangle,
    title: 'Missing evidence stays visible',
    text: 'No chip, an untrusted issuer or an unavailable score each become an amber light with its reason, so nothing passes by omission.',
  },
];

export function ControlSection() {
  return (
    <Section
      handoff={{
        text: 'Each decision and its reason becomes a record. What that record leaves out matters as much as what it keeps.',
        href: '#trust',
        label: 'Trust and privacy',
      }}
      id="control"
      index="04"
      kicker="Officer in control"
      lead="Photo Check never turns a traveller away. It explains what it found, and the officer, who can see the traveller and the document in hand, makes the call."
      title="The advisory informs. The officer decides."
    >
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <ul className="space-y-10">
          {rules.map((rule) => (
            <li className="flex gap-4" key={rule.title}>
              <rule.icon
                aria-hidden="true"
                className="mt-1 shrink-0 text-foreground"
                size={22}
                stroke={1.6}
              />
              <div>
                <h3 className="font-semibold text-lg">{rule.title}</h3>
                <p className="mt-1.5 text-muted-foreground text-sm leading-relaxed">
                  {rule.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <DecisionCard />
      </div>
    </Section>
  );
}
