import { IconLock, IconNfcOff } from '@tabler/icons-react';
import type { SignalTone } from '@/components/signal';
import {
  type FaceTone,
  type FaceVariant,
  SpecimenFace,
} from '@/components/specimen-face';
import type { DemoCase } from './demo-data';

const RINGS: Record<SignalTone, string> = {
  clear: 'border-clear/60',
  review: 'border-review',
  fail: 'border-fail',
  none: 'border-transparent',
};

type CardProps = {
  label: string;
  tone: FaceTone;
  face: FaceVariant | null;
  shown: boolean;
  ring: SignalTone;
  altered?: boolean;
  note: string;
};

function EvidenceCard({
  label,
  tone,
  face,
  shown,
  ring,
  altered = false,
  note,
}: CardProps) {
  return (
    <figure className="min-w-0">
      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-xl border-2 bg-muted transition-colors ${RINGS[ring]}`}
      >
        {shown && face ? (
          <div className="absolute inset-0 animate-rise">
            <SpecimenFace className="size-full" tone={tone} variant={face} />
            {altered ? (
              <span className="absolute inset-x-[22%] top-[22%] h-[38%] rounded-full bg-[repeating-linear-gradient(135deg,rgb(168_102_26/0.35)_0_3px,transparent_3px_7px)]" />
            ) : null}
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 border border-border border-dashed text-muted-foreground">
            {shown ? (
              <IconNfcOff aria-hidden="true" size={20} />
            ) : (
              <IconLock aria-hidden="true" size={18} />
            )}
            <span className="px-1 text-center text-[10px] leading-tight sm:text-[11px]">
              {shown ? 'No chip data' : 'Awaiting capture'}
            </span>
          </div>
        )}
        <span className="absolute top-1.5 left-2 font-mono text-[7px] text-black/45 tracking-[0.2em] sm:text-[8px]">
          SPECIMEN
        </span>
      </div>
      <figcaption className="mt-2">
        <span className="block truncate font-medium text-xs sm:text-sm">
          {label}
        </span>
        <span className="block truncate text-[10px] text-muted-foreground sm:text-xs">
          {note}
        </span>
      </figcaption>
    </figure>
  );
}

export function DemoEvidence({
  item,
  stage,
}: {
  item: DemoCase;
  stage: number;
}) {
  const compared = stage >= 2;
  const reviewed = stage >= 3;
  return (
    <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
      <EvidenceCard
        altered={item.altered && compared}
        face={item.faces.print}
        label="Printed photo"
        note="Data page"
        ring={compared ? item.print.tone : 'none'}
        shown={stage >= 1}
        tone="print"
      />
      <EvidenceCard
        face={item.faces.chip}
        label="Chip portrait"
        note="Read over NFC"
        ring="none"
        shown={stage >= 1}
        tone="chip"
      />
      <EvidenceCard
        face={item.faces.live}
        label="Live face"
        note="Guided capture"
        ring={reviewed ? item.live.tone : 'none'}
        shown={reviewed}
        tone="live"
      />
    </div>
  );
}
