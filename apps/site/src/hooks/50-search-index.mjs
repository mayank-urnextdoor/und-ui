// dist/search-index.json for the client-side search dialog (src/js/site.js, design):
//   [{ title, description, path, section }]   indexable pages only, home first.

import { isIndexable } from '../lib/seo.mjs';

export default async function searchIndex(ctx) {
  const items = ctx.pages
    .filter((p) => isIndexable(ctx, p))
    .map((p) => ({ title: p.title, description: p.description ?? '', path: p.path, section: p.section ?? '' }))
    .sort((a, b) =>
      a.path === '/' ? -1 : b.path === '/' ? 1 : a.section.localeCompare(b.section) || a.title.localeCompare(b.title),
    );
  ctx.write('search-index.json', JSON.stringify(items));
}
