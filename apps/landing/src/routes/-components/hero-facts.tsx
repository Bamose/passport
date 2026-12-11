const facts = [
  {
    term: 'Three comparisons',
    detail: 'Printed vs chip, chip vs live face, printed vs live face.',
  },
  {
    term: 'Chip authenticity',
    detail: 'Passive authentication of the issuer signature, on the phone.',
  },
  {
    term: 'Advisory, not verdict',
    detail: 'Clear or review. Overriding the advisory requires a reason.',
  },
  {
    term: 'No biometric storage',
    detail: 'Records hold outcomes and versions, never images or numbers.',
  },
];

export function HeroFacts() {
  return (
    <div className="border-border border-y">
      <dl className="mx-auto grid w-full max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div
            className="border-border border-b px-4 py-6 last:border-b-0 sm:px-6 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-8"
            key={fact.term}
          >
            <dt className="font-medium text-sm">{fact.term}</dt>
            <dd className="mt-1.5 text-muted-foreground text-sm leading-snug">
              {fact.detail}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
