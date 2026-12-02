// dist/sitemap.xml: every indexable page, lastmod = page.updated. noindex pages (404) are left out.

import { isIndexable, canonicalUrl } from '../lib/seo.mjs';

const xmlEscape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default async function sitemap(ctx) {
  const pages = ctx.pages
    .filter((p) => isIndexable(ctx, p))
    .sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : a.path.localeCompare(b.path)));
  const urls = pages.map((p) => {
    if (p.updated && !/^\d{4}-\d{2}-\d{2}$/.test(p.updated)) {
      throw new Error(`sitemap: ${p.path} updated "${p.updated}" is not an ISO date (${p.source})`);
    }
    return (
      `  <url>\n    <loc>${xmlEscape(canonicalUrl(ctx, p.path))}</loc>\n` +
      (p.updated ? `    <lastmod>${p.updated}</lastmod>\n` : '') +
      '  </url>'
    );
  });
  ctx.write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  );
}
