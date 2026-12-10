import {
  IconCpu,
  IconFaceId,
  IconPhotoEdit,
  IconUsers,
} from '@tabler/icons-react';
import { Section } from '@/components/section';

const threats = [
  {
    icon: IconPhotoEdit,
    title: 'Photo swap',
    text: "The printed portrait is replaced with someone else's. The page looks right, but the chip still holds the original photo.",
    trace: 'Printed photo vs chip photo',
  },
  {
    icon: IconUsers,
    title: 'Impostor',
    text: 'A genuine passport carried by a lookalike. Every photo on the document is real, just not of the person holding it.',
    trace: 'Chip photo vs live face',
  },
  {
    icon: IconFaceId,
    title: 'Morph',
    text: 'Two faces blended into one photo at application, so two people can travel on the same passport.',
    trace: 'Morph analysis, advisory only',
  },
  {
    icon: IconCpu,
    title: 'Edited chip',
    text: 'The chip data is rewritten to carry a new photo, so the printed page and the chip agree with each other.',
    trace: 'Chip signature check',
  },
];

export function ThreatSection() {
  return (
    <Section
      handoff={{
        text: 'Every one of these has to be caught in the same place: a desk, a queue, and one traveller at a time.',
        href: '#desk',
        label: 'The moment at the desk',
      }}
      id="threat"
      index="01"
      kicker="The threat"
      lead="Nobody has to forge a whole passport. Changing the photo, or the person carrying it, is often enough. Each attack leaves its trace in a different place, so no single comparison can catch them all."
      title="A passport photo can be wrong in four different ways."
    >
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {threats.map((threat) => (
          <li
            className="flex flex-col border-border border-t pt-6"
            key={threat.title}
          >
            <threat.icon
              aria-hidden="true"
              className="text-foreground"
              size={24}
              stroke={1.6}
            />
            <h3 className="mt-5 font-semibold text-lg">{threat.title}</h3>
            <p className="mt-2 flex-1 text-muted-foreground text-sm leading-relaxed">
              {threat.text}
            </p>
            <p className="mt-4 text-xs">
              <span className="text-muted-foreground">Where it shows: </span>
              <span className="font-medium">{threat.trace}</span>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-14 max-w-3xl text-pretty text-muted-foreground text-sm">
        And when there is no chip, or it cannot be read, there is no trusted
        reference at all. A printed photo that matches its holder proves nothing
        about a swap, so Photo Check says so instead of guessing.
      </p>
    </Section>
  );
}
