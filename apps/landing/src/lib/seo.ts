export const SITE_URL = 'https://passguard.mela-create.com';

const TITLE = 'PassGuard | Passport photo checks at the border desk';
const DESCRIPTION =
  'PassGuard compares the printed passport photo, the chip photo and the live face at the border desk, then gives the officer one advisory with plain reasons. The officer decides.';
const IMAGE = `${SITE_URL}/og-image.png`;
const IMAGE_ALT =
  'PassGuard: verify the passport photo against its chip and its holder.';

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'PassGuard',
      url: SITE_URL,
      inLanguage: 'en',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'PassGuard',
      url: SITE_URL,
      description: DESCRIPTION,
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Android',
      image: IMAGE,
    },
  ],
};

export const SEO_META = [
  { title: TITLE },
  { name: 'description', content: DESCRIPTION },
  { name: 'robots', content: 'index,follow,max-image-preview:large' },
  { name: 'application-name', content: 'PassGuard' },
  { name: 'apple-mobile-web-app-title', content: 'PassGuard' },
  { property: 'og:type', content: 'website' },
  { property: 'og:site_name', content: 'PassGuard' },
  { property: 'og:locale', content: 'en_US' },
  { property: 'og:url', content: `${SITE_URL}/` },
  { property: 'og:title', content: TITLE },
  { property: 'og:description', content: DESCRIPTION },
  { property: 'og:image', content: IMAGE },
  { property: 'og:image:width', content: '1200' },
  { property: 'og:image:height', content: '630' },
  { property: 'og:image:alt', content: IMAGE_ALT },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:title', content: TITLE },
  { name: 'twitter:description', content: DESCRIPTION },
  { name: 'twitter:image', content: IMAGE },
  { name: 'twitter:image:alt', content: IMAGE_ALT },
];

const ICON_LINKS = [
  { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'manifest', href: '/site.webmanifest' },
];

export const SEO_LINKS = [
  { rel: 'canonical', href: `${SITE_URL}/` },
  ...ICON_LINKS,
];

export const STRUCTURED_DATA_SCRIPT = {
  type: 'application/ld+json',
  children: JSON.stringify(STRUCTURED_DATA),
};
