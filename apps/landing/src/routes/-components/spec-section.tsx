import { Section } from '@/components/section';

const specs = [
  ['Document standard', 'ICAO Doc 9303 eMRTD, TD3 passports'],
  ['Chip access', 'PACE, with BAC fallback'],
  ['Chip authenticity', 'Passive authentication against a CSCA trust store'],
  ['Face detection', 'YuNet'],
  ['Face matching', 'SFace, printed vs chip and chip vs live'],
  ['Liveness', 'MiniFASNetV2, passive single frame'],
  ['Morph detection', 'Not checked, reported as such on every result'],
  ['Data leaving the device', 'SHA-256 document reference only'],
  ['Audit', 'Hash-chained per device, reports export as CSV'],
  ['Officer device', 'Android phone with NFC'],
  ['Languages', 'English, Amharic (draft)'],
] as const;

export function SpecSection() {
  return (
    <Section
      id="specifications"
      index="05"
      kicker="Specifications"
      lead="What the system does today, stated plainly. Items marked draft or not checked are not ready for a pilot."
      title="Technical specifications."
      tone="muted"
    >
      <dl className="divide-y divide-border border-border border-y">
        {specs.map(([term, value]) => (
          <div
            className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-8"
            key={term}
          >
            <dt className="text-muted-foreground text-sm">{term}</dt>
            <dd className="font-medium text-sm">{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
