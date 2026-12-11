import { Section } from '@/components/section';
import { DecisionCard } from './decision-card';

const rules = [
  {
    title: 'Clear or review, never reject',
    text: 'The advisory has two values. The officer records the decision, admit or refer, under the procedures already in place.',
  },
  {
    title: 'Disagree, with a reason',
    text: 'When the decision differs from the advisory, the officer picks a reason from an approved list. Overriding is allowed. Overriding silently is not.',
  },
  {
    title: 'Missing evidence stays visible',
    text: 'No chip, an untrusted issuer or an unavailable score each become an amber light with its reason, so nothing passes by omission.',
  },
];

export function ControlSection() {
  return (
    <Section
      id="control"
      index="03"
      kicker="Officer in control"
      lead="PassGuard never turns a traveller away. It explains what it found, and the officer, who can see the traveller and the document in hand, makes the call."
      title="The advisory informs. The officer decides."
    >
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <ul className="divide-y divide-border border-border border-y">
          {rules.map((rule, index) => (
            <li className="flex gap-5 py-6" key={rule.title}>
              <span className="pt-1 font-mono text-muted-foreground text-xs">
                0{index + 1}
              </span>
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
