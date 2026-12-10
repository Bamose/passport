import { Button } from '@mesob/ui/components/button';
import { IconMenu2, IconX } from '@tabler/icons-react';
import { useState } from 'react';
import { Brand } from '@/components/brand';
import { LinkButton } from '@/components/link-button';
import { ThemeToggle } from '@/components/theme-toggle';
import { supervisorUrl } from '@/lib/env';
import { scrollToHash } from '@/lib/scroll-to-hash';

const navItems = [
  { href: '#threat', label: 'The threat' },
  { href: '#flow', label: 'How it works' },
  { href: '#control', label: 'Officer control' },
  { href: '#trust', label: 'Privacy' },
  { href: '#status', label: 'Status' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-border border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Brand />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  className="rounded-md px-3 py-2 text-muted-foreground text-sm hover:text-foreground"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <LinkButton
            href={supervisorUrl}
            className="hidden sm:inline-flex"
            size="sm"
            variant="outline"
          >
            Supervisor console
          </LinkButton>
          <Button
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="lg:hidden"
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
          className="border-border border-t lg:hidden"
          id="mobile-nav"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {[
              ...navItems,
              { href: supervisorUrl, label: 'Supervisor console' },
            ].map((item) => (
              <li key={item.href}>
                <a
                  className="block rounded-md px-2 py-3 text-sm hover:bg-muted"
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
    </header>
  );
}
