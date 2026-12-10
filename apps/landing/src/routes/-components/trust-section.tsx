import {
  IconFlask,
  IconLink,
  IconPhotoOff,
  IconServer2,
} from '@tabler/icons-react';
import { Section } from '@/components/section';
import { AuditChain } from './audit-chain';

const points = [
  {
    icon: IconPhotoOff,
    title: 'No images on the server',
    text: 'Photos go to the face engine for scoring and are never stored. MRZ text and document numbers never leave the phone. The document is identified only by a SHA-256 document reference.',
  },
  {
    icon: IconLink,
    title: 'A hash-chained audit record',
    text: 'Each record carries the hash of the one before it, so many edits show up as a break. It cannot yet prove a log was not rewritten or cut short; external checkpoints are planned.',
  },
  {
    icon: IconServer2,
    title: 'Engines designed to run on-premise',
    text: 'The target engines (YuNet detection, SFace or TOPPAN iDGate matching, MiniFASNet liveness, differential morph detection) run on servers in Ethiopia. Today their scores are simulated.',
  },
  {
    icon: IconFlask,
    title: 'Simulation is always labelled',
    text: 'A demonstration record says so in the app, in the API response and in every export. A production build refuses to run on simulated engines.',
  },
];

export function TrustSection() {
  return (
    <Section
      handoff={{
        text: 'Because the records hold no faces, they can be shown to the people who oversee the desks.',
        href: '#supervisor',
        label: 'Supervisor view',
      }}
      id="trust"
      index="05"
      kicker="Trust and privacy"
      lead="The audit record keeps what an inspector needs to reconstruct a decision: the advisory, the decision, the override reason, each check's outcome and the engine versions. It keeps nothing that shows who the traveller was."
      title="A record of every decision, with no images in it."
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {points.map((point) => (
            <li key={point.title}>
              <point.icon
                aria-hidden="true"
                className="text-foreground"
                size={22}
                stroke={1.7}
              />
              <h3 className="mt-3 font-semibold">{point.title}</h3>
              <p className="mt-1.5 text-muted-foreground text-sm leading-relaxed">
                {point.text}
              </p>
            </li>
          ))}
        </ul>
        <AuditChain />
      </div>
    </Section>
  );
}
