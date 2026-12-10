import { ThemeProvider } from '@mesob/ui/providers';
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { THEME_SCRIPT } from '@/lib/theme-script';
import appCss from '../styles/global.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#08130F' },
      {
        name: 'description',
        content:
          'Real-time passport photo checks at the border desk: Photo Check compares the printed photo, the chip photo and the live face, then gives the officer one advisory. Face engines are in validation and their scores are simulated until then.',
      },
      { title: 'Photo Check | Passport photo checks at the desk' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
    scripts: [{ children: THEME_SCRIPT }],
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
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Outlet />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
