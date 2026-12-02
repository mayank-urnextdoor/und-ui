// Submit ui.urnextdoor.com URLs to IndexNow (Bing, Yandex, Seznam, Naver, Yep).
//
//   node scripts/indexnow-ping.mjs --dry-run              # what would be sent, nothing sent
//   node scripts/indexnow-ping.mjs                        # every URL in dist/sitemap.xml
//   node scripts/indexnow-ping.mjs --changed=<old.json>   # only pages whose hash differs from an
//                                                         # older dist/indexnow-manifest.json
//                                                         # (--changed= with no file: every page)
//
// The key comes from config/site.mjs (indexnowKey; INDEXNOW_KEY overrides) and must be
// live at https://ui.urnextdoor.com/<key>.txt before a submission is accepted.
// Run after the upload. Exit 0 on 200/202, 1 otherwise.

import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../config/site.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const changedArg = args.find((a) => a.startsWith('--changed='));

const key = String(site.indexnowKey ?? '').trim();
if (!key) {
  console.error('No IndexNow key (config/site.mjs indexnowKey or INDEXNOW_KEY).');
  process.exit(1);
}
const sitemapPath = join(dist, 'sitemap.xml');
if (!existsSync(sitemapPath)) {
  console.error('dist/sitemap.xml is missing: run `node build.mjs` first.');
  process.exit(1);
}

let urls = [...readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));

if (changedArg) {
  const oldFile = changedArg.slice('--changed='.length);
  const now = JSON.parse(readFileSync(join(dist, 'indexnow-manifest.json'), 'utf8')).pages ?? {};
  let before = {};
  if (oldFile && existsSync(oldFile) && readFileSync(oldFile, 'utf8').trim()) {
    try {
      before = JSON.parse(readFileSync(oldFile, 'utf8')).pages ?? {};
    } catch {
      console.warn(`${oldFile} is not a manifest: submitting every page.`);
    }
  }
  urls = urls.filter((u) => now[u] && now[u] !== before[u]);
}

const host = new URL(site.baseUrl).host;
const body = { host, key, keyLocation: `${site.baseUrl}/${key}.txt`, urlList: urls };

if (!urls.length) {
  console.log('IndexNow: nothing changed, nothing to submit.');
  process.exit(0);
}
if (dryRun) {
  console.log(`IndexNow dry run: ${urls.length} URL(s), key file ${body.keyLocation}`);
  for (const u of urls.slice(0, 10)) console.log('  ' + u);
  if (urls.length > 10) console.log(`  ... and ${urls.length - 10} more`);
  process.exit(0);
}

// IndexNow takes up to 10,000 URLs per request.
let ok = true;
for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ ...body, urlList: urls.slice(i, i + 10000) }),
  });
  console.log(`IndexNow: HTTP ${res.status} for ${Math.min(10000, urls.length - i)} URL(s)`);
  if (res.status !== 200 && res.status !== 202) {
    ok = false;
    console.error((await res.text()).slice(0, 500));
  }
}
process.exit(ok ? 0 : 1);
