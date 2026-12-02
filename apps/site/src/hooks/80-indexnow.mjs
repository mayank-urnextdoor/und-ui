// IndexNow (Bing, Yandex, Seznam, Naver, Yep; Google does not take part):
//   dist/<key>.txt               the key file IndexNow fetches to verify a submission
//   dist/indexnow-manifest.json  one content hash per indexable page, so
//                                `node scripts/indexnow-ping.mjs --changed=<live copy>` submits
//                                only pages that really changed. Hashed asset names are
//                                blanked first, so a shared CSS tweak is not a change of every page.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { isIndexable, canonicalUrl } from '../lib/seo.mjs';

export default async function indexnow(ctx) {
  const key = String(ctx.site.indexnowKey ?? '').trim();
  if (!key) return;
  if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) throw new Error('indexnow: key must be 8 to 128 of A-Z a-z 0-9 -');
  ctx.write(`${key}.txt`, key);

  const pages = {};
  const indexable = ctx.pages.filter((x) => isIndexable(ctx, x)).sort((a, b) => a.path.localeCompare(b.path));
  for (const p of indexable) {
    const text = readFileSync(join(ctx.dist, p.file), 'utf8').replace(
      /(\/assets\/[A-Za-z0-9/_.-]*?)\.[0-9a-f]{10}\.(js|css|woff2|svg|png)/g,
      '$1.$2',
    );
    pages[canonicalUrl(ctx, p.path)] = createHash('sha1').update(text).digest('hex');
  }
  ctx.write('indexnow-manifest.json', JSON.stringify({ generated: new Date().toISOString(), pages }, null, 2) + '\n');
}
