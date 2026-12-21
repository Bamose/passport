export type FaceVariant = 'a' | 'b' | 'morph';
export type FaceTone = 'print' | 'chip' | 'live';

const TONES = {
  print: { bg: '#b8ccb6', skin: '#93ab98', hair: '#36503f', cloth: '#5d7b69' },
  chip: { bg: '#c9cfcb', skin: '#a3aaa5', hair: '#454d48', cloth: '#6b736e' },
  live: { bg: '#e6dccd', skin: '#c3a086', hair: '#33291f', cloth: '#3f6657' },
};

const HAIR_A =
  'M30 52C28 30 39 22 50 22C62 22 72 30 70 52C66 41 60 35 50 35C40 35 34 41 30 52Z';
const HAIR_B =
  'M27 70C22 36 35 20 51 20C67 20 79 35 73 70C71 52 66 39 51 37C37 39 30 51 27 70Z';

function Hair({ variant, color }: { variant: FaceVariant; color: string }) {
  if (variant === 'morph') {
    return (
      <>
        <path d={HAIR_A} fill={color} opacity="0.7" />
        <path d={HAIR_B} fill={color} opacity="0.35" />
      </>
    );
  }
  return <path d={variant === 'a' ? HAIR_A : HAIR_B} fill={color} />;
}

export function FaceGlyph({
  variant = 'a',
  tone = 'print',
}: {
  variant?: FaceVariant;
  tone?: FaceTone;
}) {
  const c = TONES[tone];
  return (
    <g>
      <rect fill={c.bg} height="125" width="100" />
      <path d="M6 125C9 99 29 88 50 88C71 88 91 99 94 125Z" fill={c.cloth} />
      <rect fill={c.skin} height="20" rx="4" width="16" x="42" y="72" />
      <ellipse cx="50" cy="54" fill={c.skin} rx="19" ry="23" />
      <Hair color={c.hair} variant={variant} />
      <circle cx="43" cy="55" fill={c.hair} r="1.7" />
      <circle cx="57" cy="55" fill={c.hair} r="1.7" />
      <path
        d="M44 66Q50 70 56 66"
        fill="none"
        stroke={c.hair}
        strokeLinecap="round"
        strokeWidth="1.6"
      />
      {variant === 'b' ? (
        <g fill="none" stroke={c.hair} strokeWidth="1.6">
          <circle cx="43" cy="55" r="6" />
          <circle cx="57" cy="55" r="6" />
          <path d="M49 55h2" />
        </g>
      ) : null}
    </g>
  );
}

export function SpecimenFace({
  variant = 'a',
  tone = 'print',
  className = '',
}: {
  variant?: FaceVariant;
  tone?: FaceTone;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 100 125"
      xmlns="http://www.w3.org/2000/svg"
    >
      <FaceGlyph tone={tone} variant={variant} />
    </svg>
  );
}
