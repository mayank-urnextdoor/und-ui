// Markdown twins for AI agents and answer engines: dist/<path>.md for every indexable
// page that has page.markdown (home: dist/index.md). Each twin opens with a small YAML
// front matter block (title, description, canonical URL, updated date) so a copied
// file still says where it came from and how fresh it is. The layout links the twin
// with <link rel="alternate" type="text/markdown"> (src/lib/seo.mjs).

import { isIndexable, canonicalUrl, mdTwinPath } from '../lib/seo.mjs';

const yamlStr = (s) => JSON.stringify(String(s ?? ''));

export function twinFor(ctx, page) {
  const head = [
    '---',
    `title: ${yamlStr(page.title)}`,
    `description: ${yamlStr(page.description)}`,
    `canonical: ${canonicalUrl(ctx, page.path)}`,
    page.updated ? `updated: ${page.updated}` : null,
    `source: ${yamlStr(`${ctx.site.brand} by ${ctx.site.org.name}, ${ctx.site.license} licence`)}`,
    '---',
    '',
  ].filter((l) => l !== null);
  return head.join('\n') + String(page.markdown).trim() + '\n';
}

export default async function markdownTwins(ctx) {
  for (const page of ctx.pages) {
    if (!isIndexable(ctx, page) || !page.markdown) continue;
    ctx.write(mdTwinPath(page.path).slice(1), twinFor(ctx, page));
  }
}
