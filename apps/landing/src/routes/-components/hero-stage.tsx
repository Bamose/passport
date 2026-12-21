import { useId } from 'react';
import {
  FaceGlyph,
  type FaceTone,
  type FaceVariant,
} from '@/components/specimen-face';
import { HeroPassport } from './hero-passport';
import type { HeroLoop } from './use-hero-loop';

const GREEN = '#1b7a5a';
const RED = '#be3d2a';
const FACE_BOX =
  'M24 40V30a4 4 0 0 1 4-4h10M90 26h10a4 4 0 0 1 4 4v10M104 96v10a4 4 0 0 1-4 4H90M38 110H28a4 4 0 0 1-4-4V96';

type CardProps = {
  x: number;
  y: number;
  on: boolean;
  tone: FaceTone;
  face: FaceVariant;
  title: string;
  detail: string;
  alert: boolean;
  scanning?: boolean;
};

function PortraitCard({
  x,
  y,
  on,
  tone,
  face,
  title,
  detail,
  alert,
  scanning = false,
}: CardProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="pop" data-on={on}>
        <rect
          fill="#f9faf3"
          height="186"
          rx="16"
          stroke={alert ? RED : '#e3e8dc'}
          strokeWidth={alert ? 3 : 1}
          width="152"
        />
        <svg
          aria-hidden="true"
          height="124"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 100 125"
          width="128"
          x="12"
          y="12"
        >
          <FaceGlyph tone={tone} variant={face} />
        </svg>
        {scanning ? (
          <path
            className="draw"
            d={FACE_BOX}
            data-on={on}
            fill="none"
            pathLength={1}
            stroke="#a5ffb9"
            strokeLinecap="round"
            strokeWidth="2.5"
          />
        ) : null}
        <text fill="#142d2a" fontSize="12.5" fontWeight="650" x="14" y="158">
          {title}
        </text>
        <text fill="#52645d" fontSize="9.5" x="14" y="174">
          {detail}
        </text>
      </g>
    </g>
  );
}

function Badge({
  x,
  y,
  on,
  ok,
}: {
  x: number;
  y: number;
  on: boolean;
  ok: boolean;
}) {
  return (
    <g
      className="fade"
      data-on={on}
      style={{ transitionDelay: on ? '0.7s' : '0s' }}
      transform={`translate(${x - 44} ${y - 13})`}
    >
      <rect fill={ok ? '#e2f5e7' : '#fbe3dd'} height="26" rx="13" width="88" />
      <circle cx="16" cy="13" fill={ok ? GREEN : RED} r="4" />
      <text
        fill={ok ? GREEN : RED}
        fontSize="11.5"
        fontWeight="700"
        x="27"
        y="17"
      >
        {ok ? 'Match' : 'Differs'}
      </text>
    </g>
  );
}

export function HeroStage({ loop }: { loop: HeroLoop }) {
  const id = `hero-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const { scenario, phase, reached } = loop;
  const compared = reached('compare');

  return (
    <svg
      aria-hidden="true"
      className="hero-stage block h-auto w-full overflow-visible"
      viewBox="0 0 600 430"
      xmlns="http://www.w3.org/2000/svg"
    >
      <HeroPassport
        compared={compared}
        face={scenario.faces.print}
        id={id}
        matches={scenario.printMatch}
        phase={phase}
      />
      <path
        className="draw"
        d="M86 112C104 6 336 -6 424 84"
        data-on={compared}
        fill="none"
        pathLength={1}
        stroke={scenario.printMatch ? '#8fdcaa' : '#f08a74'}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <path
        className="draw"
        d="M502 194V236"
        data-on={compared}
        fill="none"
        pathLength={1}
        stroke={scenario.liveMatch ? '#8fdcaa' : '#f08a74'}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <PortraitCard
        alert={false}
        detail="Signed data, read over NFC"
        face={scenario.faces.chip}
        on={reached('chip')}
        title="Chip portrait"
        tone="chip"
        x={426}
        y={8}
      />
      <PortraitCard
        alert={compared && !scenario.liveMatch}
        detail="Guided capture, liveness"
        face={scenario.faces.live}
        on={reached('live')}
        scanning
        title="Live face"
        tone="live"
        x={426}
        y={236}
      />
      <Badge on={compared} ok={scenario.printMatch} x={232} y={34} />
      <Badge on={compared} ok={scenario.liveMatch} x={502} y={215} />
    </svg>
  );
}
