import { Button } from '@mesob/ui/components/button';
import { IconArrowUpRight, IconMenu2, IconX } from '@tabler/icons-react';
import { useState } from 'react';
import { Brand } from '@/components/brand';
import { LinkButton } from '@/components/link-button';
import { CONTAINER } from '@/components/section';
import { ThemeToggle } from '@/components/theme-toggle';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { supervisorUrl } from '@/lib/env';
import { scrollToHash } from '@/lib/scroll-to-hash';

const NAV_ITEMS = [
  { href: '#journey', label: 'How it works' },
  { href: '#demo', label: 'Demo' },
  { href: '#supervisors', label: 'Supervisors' },
  { href: '#security', label: 'Security' },
  { href: '#development', label: 'Development' },
  { href: '#deployment', label: 'Deployment' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const progress = useScrollProgress();

  return (
    <header className="dark sticky top-0 z-40 border-white/10 border-b bg-ink/95 text-foreground backdrop-blur supports-[backdrop-filter]:bg-ink/85">
      <div
        className={`${CONTAINER} flex h-16 items-center gap-4 lg:h-[4.5rem]`}
      >
        <Brand />
        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  className="rounded-md px-3 py-2 text-[13px] text-ink-muted transition-colors hover:text-mint"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1.5 xl:ml-2">
          <ThemeToggle />
          <LinkButton
            className="hidden md:inline-flex"
            href={supervisorUrl}
            size="sm"
            variant="outline"
          >
            Console
            <IconArrowUpRight aria-hidden="true" size={14} />
          </LinkButton>
          <LinkButton className="hidden sm:inline-flex" href="#demo" size="sm">
            Try the demo
          </LinkButton>
          <Button
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="xl:hidden"
            onClick={() => setOpen(!open)}
            size="icon"
            variant="ghost"
          >
            {open ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </Button>
        </div>
      </div>
      {open ? (
        <nav
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-white/10 border-t xl:hidden"
          id="mobile-nav"
        >
          <ul className={`${CONTAINER} grid gap-1 py-3 sm:grid-cols-2`}>
            {[
              ...NAV_ITEMS,
              { href: '#demo', label: 'Try the demo' },
              { href: supervisorUrl, label: 'Open the console' },
            ].map((item) => (
              <li key={item.label}>
                <a
                  className="block rounded-lg px-3 py-3 text-ink-foreground text-sm hover:bg-white/5"
                  href={item.href}
                  onClick={(event) => {
                    setOpen(false);
                    if (item.href.startsWith('#')) {
                      event.preventDefault();
                      requestAnimationFrame(() => scrollToHash(item.href));
                    }
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-mint"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
