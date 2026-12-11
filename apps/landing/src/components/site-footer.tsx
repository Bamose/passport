import { Brand } from '@/components/brand';
import { apiDocsUrl, supervisorUrl } from '@/lib/env';

const links = [
  {
    title: 'Product',
    items: [
      { href: '#flow', label: 'How it works' },
      { href: '#control', label: 'Officer control' },
      { href: '#trust', label: 'Privacy' },
      { href: '#status', label: 'Status' },
    ],
  },
  {
    title: 'For teams',
    items: [
      { href: supervisorUrl, label: 'Supervisor console' },
      { href: apiDocsUrl, label: 'API reference' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-border border-t bg-background">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 text-sm sm:px-6 md:grid-cols-[1.6fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <Brand />
          <p className="max-w-sm text-pretty text-muted-foreground">
            Passport photo checks at the border desk. A prototype built for KAMA
            Challenge 03. Specimen data only, and the officer always decides.
          </p>
        </div>
        {links.map((group) => (
          <div key={group.title}>
            <p className="font-medium">{group.title}</p>
            <ul className="mt-3 space-y-2">
              {group.items.map((item) => (
                <li key={item.label}>
                  <a
                    className="text-muted-foreground hover:text-foreground"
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
      <div className="border-border border-t">
        <p className="mx-auto w-full max-w-6xl px-4 py-5 text-muted-foreground text-xs sm:px-6 lg:px-8">
          Not affiliated with or endorsed by TOPPAN Security Ethiopia or any
          government agency.
        </p>
      </div>
    </footer>
  );
}
