// Site-wide settings for ui.urnextdoor.com. Read through ctx.site in pages and hooks.

export default {
  baseUrl: 'https://ui.urnextdoor.com', // canonical origin, no trailing slash
  apexUrl: 'https://urnextdoor.com',
  brand: 'UND UI',
  titleSuffix: 'UND UI',
  tagline: 'One design system for every stack',
  description:
    'UND UI is an open-source design system: 118 accessible web components, a CSS-only layer, React, Vue and Angular wrappers, and native Flutter, SwiftUI and Compose packages.',
  locale: 'en_IN',
  lang: 'en',
  twitter: '@withurnextdoor',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  ogImage: '/og/default.png', // 1200x630, written by the OG hook

  repoUrl: 'https://github.com/mayank-urnextdoor/und-ui',
  npmOrgUrl: 'https://www.npmjs.com/org/und-ui',
  pubDevUrl: 'https://pub.dev/packages/und_ui',
  license: 'MIT',

  // The one publisher identity shared with the apex and the other subdomains.
  org: {
    id: 'https://urnextdoor.com#organization',
    name: 'Ur Next Door',
    alternateName: ['UrNextDoor', 'UND'],
    url: 'https://urnextdoor.com',
    logo: 'https://urnextdoor.com/logo.png',
    email: 'support@urnextdoor.com',
    sameAs: [
      'https://www.facebook.com/withurnextdoor',
      'https://www.instagram.com/withurnextdoor',
      'https://in.linkedin.com/company/urnextdoor',
      'https://x.com/withurnextdoor',
      'https://www.youtube.com/@withurnextdoor',
      'https://github.com/mayank-urnextdoor',
    ],
  },

  apexLinks: {
    privacy: 'https://urnextdoor.com/privacy',
    terms: 'https://urnextdoor.com/terms',
    contact: 'https://urnextdoor.com/contact',
    about: 'https://urnextdoor.com/about-us',
    tools: 'https://tools.urnextdoor.com',
  },

  // Header navigation (order matters), centred in the top bar like the Astryx docsite.
  nav: [
    { label: 'Docs', href: '/docs/getting-started', match: '/docs' },
    { label: 'Components', href: '/components' },
    { label: 'Templates', href: '/templates' },
    { label: 'Themes', href: '/themes' },
    { label: 'Playground', href: '/playground' },
  ],

  // Footer link row (the Astryx docsite footer: one centred row).
  footerNav: [
    { label: 'Docs', href: '/docs/getting-started' },
    { label: 'Components', href: '/components' },
    { label: 'Templates', href: '/templates' },
    { label: 'Themes', href: '/themes' },
    { label: 'Theme builder', href: '/themes/builder' },
    { label: 'Playground', href: '/playground' },
    { label: 'Sandbox', href: '/sandbox' },
    { label: 'Blog', href: '/blog' },
    { label: 'Community', href: '/community' },
    { label: 'Changelog', href: '/changelog' },
  ],

  // Same key as the other UND sites (public; served at /{key}.txt). Empty = off.
  indexnowKey: process.env.INDEXNOW_KEY ?? '17b4e5c522a6c4cd27402dc34f6c9c04',

  // Analytics are off: no cookies, so no consent banner is needed. Set an id
  // only together with the shared DPDP consent banner.
  ga4Id: '',
};
