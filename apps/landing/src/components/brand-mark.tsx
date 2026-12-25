export function BrandMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      viewBox="18 18 72 72"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect fill="#053b2d" height="72" rx="16" width="72" x="18" y="18" />
      <path
        d="M40,29.5H54.5A19.5,19.5 0,0 1,54.5 68.5H45V73.5A5,5 0,0 1,35 73.5V34.5A5,5 0,0 1,40 29.5ZM54.5,39.5A9.5,9.5 0,1 0,54.5 58.5A9.5,9.5 0,1 0,54.5 39.5Z"
        fill="#ffffff"
        fillRule="evenodd"
      />
      <circle cx="54.5" cy="49" fill="#6ee7b7" r="5" />
    </svg>
  );
}
