import { ThemeProvider } from '@mesob/ui/providers';
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { SEO_LINKS, SEO_META, STRUCTURED_DATA_SCRIPT } from '@/lib/seo';
import { THEME_SCRIPT } from '@/lib/theme-script';
import appCss from '../styles/global.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#102b29' },
      ...SEO_META,
    ],
    links: [{ rel: 'stylesheet', href: appCss }, ...SEO_LINKS],
    scripts: [{ children: THEME_SCRIPT }, STRUCTURED_DATA_SCRIPT],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Outlet />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
