const BACKDROPS = {
  print: 'from-stone-200 to-stone-300',
  chip: 'from-slate-200 to-slate-300 grayscale',
  live: 'from-emerald-100 to-stone-200',
};

const HAIR = {
  same: 'M28 34C28 20 36 14 45 14C55 14 62 20 62 33C58 27 52 24 45 24C38 24 32 27 28 34Z',
  other:
    'M26 46C22 24 32 12 45 12C59 12 68 24 64 46C62 34 56 26 45 26C34 26 28 34 26 46Z',
};

type SpecimenPhotoProps = {
  variant: keyof typeof BACKDROPS;
  label: string;
  differs?: boolean;
  empty?: boolean;
  flagged?: boolean;
};

export function SpecimenPhoto({
  variant,
  label,
  differs = false,
  empty = false,
  flagged = false,
}: SpecimenPhotoProps) {
  return (
    <figure className="min-w-0 flex-1">
      <div
        aria-hidden="true"
        className={`relative aspect-[3/4] overflow-hidden rounded-lg bg-gradient-to-b ring-2 transition ${BACKDROPS[variant]} ${flagged ? 'ring-fail' : 'ring-transparent'}`}
      >
        {empty ? (
          <span className="absolute inset-1.5 rounded-md border border-stone-400 border-dashed" />
        ) : (
          <svg
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-0 w-full animate-demo-in ${differs ? 'text-stone-700' : 'text-stone-500'}`}
            fill="currentColor"
            viewBox="0 0 90 100"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse
              cx="45"
              cy="42"
              opacity="0.55"
              rx={differs ? 19 : 17}
              ry="21"
            />
            <path d={differs ? HAIR.other : HAIR.same} opacity="0.75" />
            <path
              d="M6 100C8 80 24 70 45 70C66 70 82 80 84 100Z"
              opacity="0.6"
            />
          </svg>
        )}
        <span className="absolute top-1 left-1.5 font-mono text-[6px] text-stone-600 tracking-widest">
          SPECIMEN
        </span>
      </div>
      <figcaption className="mt-1 text-center text-[10px] text-muted-foreground">
        {label}
      </figcaption>
    </figure>
  );
}
