import { BrandShield } from '@/components/brand-shield';

export function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <a
      aria-label="PassGuard, back to top"
      className="inline-flex items-center gap-2.5"
      href="#top"
    >
      <BrandShield />
      <span
        className={`font-semibold text-base tracking-tight ${onDark ? 'text-ink-foreground' : ''}`}
      >
        PassGuard
      </span>
    </a>
  );
}
