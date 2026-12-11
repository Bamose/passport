import { Section } from '@/components/section';
import { AuditChain } from './audit-chain';

const points = [
  {
    title: 'No images on the server',
    text: 'Photos go to the face engine for scoring and are never stored. MRZ text and document numbers never leave the phone. A document is identified only by a SHA-256 reference.',
  },
  {
    title: 'A hash-chained audit record',
    text: 'Each record carries the hash of the one before it, so many edits show up as a break. It cannot yet prove a log was not rewritten or cut short; external checkpoints are planned.',
  },
  {
    title: 'Open engines, run on-premise',
    text: 'Face detection (YuNet), matching (SFace) and liveness (MiniFASNet) run on the PassGuard server today, with no cloud service. They still need evaluation on specimens before a pilot.',
  },
  {
    title: 'Every result is traceable',
    text: 'Each record names the engine, policy and trust store versions that produced it, and whether it was a demonstration. A production build refuses to start on unapproved engines.',
  },
];

export function TrustSection() {
  return (
    <Section
      id="trust"
      index="04"
      kicker="Trust and privacy"
      lead="The audit record keeps what an inspector needs to reconstruct a decision: the advisory, the decision, the override reason, each check's outcome and the engine versions. It keeps nothing that shows who the traveller was."
      title="A record of every decision, with no images in it."
      tone="ink"
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {points.map((point) => (
            <li className="border-border border-t py-6" key={point.title}>
              <h3 className="font-semibold">{point.title}</h3>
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
