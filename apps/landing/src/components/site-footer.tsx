import { Brand } from '@/components/brand';
import { CONTAINER } from '@/components/section';
import { apiDocsUrl, supervisorUrl } from '@/lib/env';

const LINKS = [
  {
    title: 'Product',
    items: [
      { href: '#journey', label: 'How it works' },
      { href: '#demo', label: 'Officer demo' },
      { href: '#checks', label: 'Inside a check' },
      { href: '#development', label: 'Development' },
    ],
  },
  {
    title: 'Teams',
    items: [
      { href: '#supervisors', label: 'Supervisor workspace' },
      { href: '#security', label: 'Security' },
      { href: '#deployment', label: 'Deployment' },
    ],
  },
  {
    title: 'Open',
    items: [
      { href: supervisorUrl, label: 'Product console' },
      { href: apiDocsUrl, label: 'API reference' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="dark bg-ink text-foreground">
      <div
        className={`${CONTAINER} grid gap-10 py-14 text-sm sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]`}
      >
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <Brand />
          <p className="max-w-sm text-pretty text-muted-foreground">
            Passport photo and identity checks for the inspection desk. A
            prototype built for KAMA Challenge 03, tested on specimen passports.
            The officer always decides.
          </p>
        </div>
        {LINKS.map((group) => (
          <div key={group.title}>
            <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.16em]">
              {group.title}
            </p>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li key={item.label}>
                  <a
                    className="text-foreground/85 transition-colors hover:text-mint"
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
