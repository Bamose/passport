import { Section } from '@/components/section';

const threats = [
  {
    title: 'Photo swap',
    text: "The printed portrait is replaced with someone else's. The page looks right, but the chip still holds the original photo.",
    trace: 'Printed photo vs chip photo',
  },
  {
    title: 'Impostor',
    text: 'A genuine passport carried by a lookalike. Every photo on the document is real, just not of the person holding it.',
    trace: 'Chip photo vs live face',
  },
  {
    title: 'Morph',
    text: 'Two faces blended into one photo at application, so two people can travel on the same passport.',
    trace: 'Morph analysis, advisory only',
  },
  {
    title: 'Edited chip',
    text: 'The chip data is rewritten to carry a new photo, so the printed page and the chip agree with each other.',
    trace: 'Chip signature check',
  },
];

export function ThreatSection() {
  return (
    <Section
      id="threat"
      index="01"
      kicker="The threat"
      lead="Nobody has to forge a whole passport. Changing the photo, or the person carrying it, is often enough. Each attack leaves its trace in a different place, so no single comparison can catch them all."
      title="A passport photo can be wrong in four ways."
    >
      <ul className="grid border-border border-t border-l sm:grid-cols-2 lg:grid-cols-4">
        {threats.map((threat, index) => (
          <li
            className="flex flex-col border-border border-r border-b p-6"
            key={threat.title}
          >
            <span className="font-mono text-muted-foreground text-xs">
              {String.fromCharCode(65 + index)}
            </span>
            <h3 className="mt-3 font-semibold text-lg">{threat.title}</h3>
            <p className="mt-2 flex-1 text-muted-foreground text-sm leading-relaxed">
              {threat.text}
            </p>
            <p className="mt-6 text-xs">
              <span className="text-muted-foreground">Caught by </span>
              <span className="font-medium">{threat.trace}</span>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-3xl text-pretty text-muted-foreground text-sm">
        When there is no chip, or it cannot be read, there is no trusted
        reference at all. A printed photo that matches its holder proves nothing
        about a swap, so PassGuard says so instead of guessing.
      </p>
    </Section>
  );
}
