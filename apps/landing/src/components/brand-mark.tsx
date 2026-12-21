import { useId } from 'react';

export function BrandMark({ className = 'size-8' }: { className?: string }) {
  const id = `brand-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      viewBox="0 0 1024 1024"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#059669" />
          <stop offset="1" stopColor="#064e3b" />
        </linearGradient>
      </defs>
      <rect fill={`url(#${id})`} height="1024" rx="232" width="1024" />
      <g transform="translate(512 512) scale(1.2) translate(-545 -538)">
        <rect fill="#ffffff" height="524" rx="44" width="380" x="322" y="250" />
        <path
          d="M402 360v-36a24 24 0 0 1 24-24h36M562 300h36a24 24 0 0 1 24 24v36M622 520v36a24 24 0 0 1-24 24h-36M462 580h-36a24 24 0 0 1-24-24v-36"
          fill="none"
          stroke="#047857"
          strokeLinecap="round"
          strokeWidth="22"
        />
        <circle cx="512" cy="412" fill="#065f46" r="56" />
        <path d="M424 556c8-56 46-86 88-86s80 30 88 86z" fill="#065f46" />
        <rect fill="#a7f3d0" height="22" rx="11" width="280" x="372" y="634" />
        <rect fill="#a7f3d0" height="22" rx="11" width="200" x="372" y="678" />
        <circle
          cx="676"
          cy="734"
          fill="#10b981"
          r="92"
          stroke="#ffffff"
          strokeWidth="22"
        />
        <path
          d="M632 736l30 30 58-62"
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="28"
        />
      </g>
    </svg>
  );
}
