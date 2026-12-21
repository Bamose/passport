import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { themeStyle } from '@/lib/theme-style';
import { AppProviders } from '@/providers/app-providers';
import appCss from '../styles/global.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'robots', content: 'noindex,nofollow' },
      { name: 'theme-color', content: '#FFFFFF' },
      {
        name: 'description',
        content:
          'PassGuard supervisor console: checks, devices, users and configuration approvals.',
      },
      { name: 'application-name', content: 'PassGuard Console' },
      { name: 'apple-mobile-web-app-title', content: 'PassGuard' },
      { title: 'PassGuard Console' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <style dangerouslySetInnerHTML={{ __html: themeStyle() }} />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <AppProviders>
          <Outlet />
        </AppProviders>
        <Scripts />
      </body>
    </html>
  );
}
