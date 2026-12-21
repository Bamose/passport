import { FaceGlyph, type FaceVariant } from '@/components/specimen-face';
import type { HeroPhase } from './hero-data';

const MRZ = [
  'P<SPCSPECIMEN<<TRAVELLER<DEMO<<<<<<<<<<<<<<<',
  'DEMO00012<1SPC9001014F3101012<<<<<<<<<<<<<06',
];

const FIELDS = [
  { x: 128, y: 64, label: 'Type', value: 'P' },
  { x: 168, y: 64, label: 'Code', value: 'SPC' },
  { x: 228, y: 64, label: 'Document no.', value: 'DEMO00012' },
  { x: 128, y: 98, label: 'Surname', value: 'SPECIMEN' },
  { x: 128, y: 132, label: 'Given names', value: 'TRAVELLER DEMO' },
  { x: 128, y: 166, label: 'Nationality', value: 'FICTIONAL' },
  { x: 228, y: 166, label: 'Date of birth', value: '01 JAN 1990' },
];

const WAVES = [
  'M4 -7a9 9 0 0 1 0 14',
  'M11 -13a16 16 0 0 1 0 26',
  'M18 -19a23 23 0 0 1 0 38',
];

const BRACKETS =
  'M10 30V14a4 4 0 0 1 4-4h16M86 10h16a4 4 0 0 1 4 4v16M106 150v16a4 4 0 0 1-4 4H86M30 170H14a4 4 0 0 1-4-4v-16';

type HeroPassportProps = {
  id: string;
  face: FaceVariant;
  phase: HeroPhase;
  compared: boolean;
  matches: boolean;
};

export function HeroPassport({
  id,
  face,
  phase,
  compared,
  matches,
}: HeroPassportProps) {
  const clip = `${id}-clip`;
  const glow = `${id}-glow`;

  return (
    <g transform="translate(20 66) rotate(-4 186 131)">
      <g className="float">
        <defs>
          <clipPath id={clip}>
            <rect height="262" rx="14" width="372" />
          </clipPath>
          <filter height="400%" id={glow} width="140%" x="-20%" y="-150%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <g clipPath={`url(#${clip})`}>
          <rect fill="#dbe6d0" height="262" width="372" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((step) => (
            <ellipse
              cx="250"
              cy="120"
              fill="none"
              key={step}
              rx={28 + step * 24}
              ry={16 + step * 13}
              stroke="#5f8f69"
              strokeOpacity="0.18"
            />
          ))}
          <rect fill="#c7d8bc" height="36" width="372" />
          <rect fill="#e9f0e2" height="70" width="372" y="192" />
          <text
            fill="#243d31"
            fontSize="11"
            fontWeight="700"
            letterSpacing="2.6"
            x="16"
            y="23"
          >
            PASSPORT
          </text>
          <text
            fill="#4f6a59"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="1.6"
            textAnchor="end"
            x="356"
            y="22"
          >
            SPECIMEN / NOT VALID
          </text>
          <svg
            aria-hidden="true"
            height="122"
            preserveAspectRatio="xMidYMid slice"
            viewBox="0 0 100 125"
            width="96"
            x="16"
            y="52"
          >
            <FaceGlyph tone="print" variant={face} />
          </svg>
          <svg
            aria-hidden="true"
            height="46"
            opacity="0.28"
            preserveAspectRatio="xMidYMid slice"
            viewBox="0 0 100 125"
            width="36"
            x="322"
            y="122"
          >
            <FaceGlyph tone="print" variant={face} />
          </svg>
          {FIELDS.map((field) => (
            <g key={field.label}>
              <text
                fill="#5b7464"
                fontSize="7"
                letterSpacing="0.8"
                x={field.x}
                y={field.y}
              >
                {field.label.toUpperCase()}
              </text>
              <text
                fill="#17352a"
                fontSize="11"
                fontWeight="650"
                x={field.x}
                y={field.y + 14}
              >
                {field.value}
              </text>
            </g>
          ))}
          <rect
            className="sweep"
            data-state={phase === 'mrz' ? 'run' : 'done'}
            fill="#8ff0aa"
            height="54"
            opacity="0.4"
            rx="4"
            width="356"
            x="8"
            y="200"
          />
          {MRZ.map((line, index) => (
            <text
              className="font-mono"
              fill="#18352a"
              fontSize="11"
              key={line}
              lengthAdjust="spacingAndGlyphs"
              textLength="344"
              x="14"
              y={222 + index * 22}
            >
              {line}
            </text>
          ))}
          <g className="scan" data-on={phase === 'mrz'}>
            <rect
              fill="#a5ffb9"
              filter={`url(#${glow})`}
              height="8"
              width="372"
              y="2"
            />
            <rect fill="#d8ffe1" height="2" width="372" y="5" />
          </g>
        </g>
        <path
          className="draw"
          d={BRACKETS}
          data-on={compared}
          fill="none"
          pathLength={1}
          stroke={matches ? '#1b7a5a' : '#be3d2a'}
          strokeLinecap="round"
          strokeWidth="3"
          transform="translate(2 4)"
        />
        <g transform="translate(316 50)">
          <rect
            fill="none"
            height="26"
            rx="4"
            stroke="#243d31"
            strokeWidth="1.6"
            width="38"
          />
          <circle
            cx="19"
            cy="13"
            fill="none"
            r="5.5"
            stroke="#243d31"
            strokeWidth="1.6"
          />
          <path d="M0 13h13.5M24.5 13H38" stroke="#243d31" strokeWidth="1.6" />
          <g
            fill="none"
            stroke="#a5ffb9"
            strokeLinecap="round"
            strokeWidth="2.4"
            transform="translate(44 13)"
          >
            {WAVES.map((d) => (
              <path className="wave" d={d} data-on={phase === 'chip'} key={d} />
            ))}
          </g>
        </g>
      </g>
    </g>
  );
}
