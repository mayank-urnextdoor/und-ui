// dist/site.webmanifest, dist/.well-known/security.txt and dist/humans.txt.
// The icons are the design builder's files in public/; the manifest lists only those present.

import { existsSync } from 'node:fs';
import { join } from 'node:path';

export default async function webmanifest(ctx) {
  const { site, dist } = ctx;
  const icons = [
    { src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    { src: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    { src: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    { src: '/icon-maskable-512.png', type: 'image/png', sizes: '512x512', purpose: 'maskable' },
    { src: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' },
  ].filter((i) => existsSync(join(dist, i.src.slice(1))));
  const manifest = {
    name: `${site.brand}: ${site.tagline}`,
    short_name: site.brand,
    description: site.description,
    id: '/',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    lang: site.lang,
    background_color: '#f7f7fb',
    theme_color: '#504fec',
    icons,
  };
  ctx.write('site.webmanifest', JSON.stringify(manifest, null, 2) + '\n');

  const expires = new Date(Date.now() + 365 * 86400e3).toISOString().replace(/\.\d+Z$/, 'Z');
  ctx.write(
    '.well-known/security.txt',
    `Contact: ${site.repoUrl}/security\n` +
      `Expires: ${expires}\n` +
      'Preferred-Languages: en\n' +
      `Canonical: ${site.baseUrl}/.well-known/security.txt\n` +
      `Policy: ${site.repoUrl}/security/policy\n`,
  );

  ctx.write(
    'humans.txt',
    `/* TEAM */\nPublisher: ${site.org.name}\nSite: ${site.org.url}\nSource: ${site.repoUrl}\n\n` +
      `/* SITE */\nLast update: ${ctx.buildDate}\nLibrary: ${site.brand} ${ctx.und?.version ?? ''}\n` +
      `Licence: ${site.license}\nStandards: HTML, CSS, Web Components\nFonts: Inter\n`,
  );
}
