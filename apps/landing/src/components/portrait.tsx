type PortraitProps = {
  variant: 'print' | 'chip' | 'live';
  className?: string;
};

const tone = {
  print: 'bg-secondary',
  chip: 'bg-accent',
  live: 'bg-muted',
};

export function Portrait({ variant, className = '' }: PortraitProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[4/5] overflow-hidden rounded-md border border-border ${tone[variant]} ${className}`}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full text-muted-foreground"
        fill="none"
        viewBox="0 0 120 150"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 119C20 101 38 96 60 96C82 96 100 101 120 119V150H0V119Z"
          fill="currentColor"
          opacity="0.35"
        />
        <path
          d="M60 87C75 87 85 73 85 55C85 36 75 25 60 25C45 25 35 36 35 55C35 73 45 87 60 87Z"
          fill="currentColor"
          opacity="0.22"
        />
        <path
          d="M35 53C31 34 42 19 59 18C77 17 88 30 85 51C80 38 69 31 58 32C48 33 41 40 35 53Z"
          fill="currentColor"
          opacity="0.45"
        />
      </svg>
      {variant === 'live' ? (
        <span className="absolute inset-2 rounded-sm border border-primary/60 border-dashed" />
      ) : null}
      <span className="absolute inset-x-0 bottom-1 text-center font-mono text-[8px] text-muted-foreground tracking-widest">
        SPECIMEN
      </span>
    </div>
  );
}
