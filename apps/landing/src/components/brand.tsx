import { IconScan } from '@tabler/icons-react';

export function Brand() {
  return (
    <a
      aria-label="Photo Check, back to top"
      className="inline-flex items-center gap-2.5"
      href="#top"
    >
      <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground">
        <IconScan aria-hidden="true" size={18} stroke={1.8} />
      </span>
      <span className="font-semibold text-base tracking-tight">
        Photo Check
      </span>
    </a>
  );
}
