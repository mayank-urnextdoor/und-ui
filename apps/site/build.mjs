// Build ui.urnextdoor.com into dist/. Static output only: nothing runs on the server.
//
//   node build.mjs
//
// 1. Stage the built library from the workspace packages into .cache/und-ui/ (src/lib/und-source.mjs),
//    wipe dist/, copy public/ into it, copy .cache/und-ui/ to dist/und/<version>/
//    (the self-hosted library: immutable, versioned URL).
// 2. Load data (src/data/*.mjs): ctx.und (library manifest), ctx.components, ctx.docs.
// 3. Collect pages: every src/pages/*.mjs exports `pages(ctx)` -> Page[] (see ARCHITECTURE.md).
// 4. Render each page through src/views/layout.mjs and write dist/<file>.
// 5. Run every src/hooks/*.mjs in filename order: `export default async (ctx) => {}`.
// Any thrown error fails the build with exit 1.

import { rmSync, mkdirSync, cpSync, writeFileSync, readdirSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import site from './config/site.mjs';
import { createAssets } from './src/lib/assets.mjs';
import { stageUnd, UND_DIR } from './src/lib/und-source.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const started = Date.now();

const load = (rel) => import(pathToFileURL(join(root, rel)).href);
const modulesIn = (dir) =>
  existsSync(join(root, dir))
    ? readdirSync(join(root, dir)).filter((f) => f.endsWith('.mjs')).sort().map((f) => `${dir}/${f}`)
    : [];

function write(rel, content) {
  const out = join(dist, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, content);
}

async function main() {
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist, { recursive: true });
  if (existsSync(join(root, 'public'))) cpSync(join(root, 'public'), dist, { recursive: true });

  const und = process.env.UND_SKIP_STAGE && existsSync(join(root, UND_DIR, 'manifest.json'))
    ? JSON.parse(readFileSync(join(root, UND_DIR, 'manifest.json'), 'utf8'))
    : stageUnd(root);
  // The library is served from /und/<version>/ (immutable). ctx.undUrl('core/cdn/autoloader.js').
  const undBase = `/und/${und.version}`;
  cpSync(join(root, UND_DIR), join(dist, 'und', und.version), {
    recursive: true,
    // Build-time inputs (specs, docs, manifest) stay out of the public tree; custom-elements.json is
    // published on purpose (the machine-readable API for agents and tools).
    filter: (src) => !/[\\/]\.cache[\\/]und-ui[\\/](specs|docs|manifest\.json|CHANGELOG\.md)(?:[\\/]|$)/.test(src),
  });

  const ctx = {
    root,
    dist,
    site,
    und,
    undUrl: (rel) => `${undBase}/${rel}`,
    assets: createAssets({ root, dist }),
    write,
    pages: [],
    buildDate: new Date().toISOString().slice(0, 10),
  };

  for (const rel of modulesIn('src/data')) {
    const mod = await load(rel);
    await mod.default(ctx); // each data module attaches its data to ctx (ctx.components, ctx.docs, ...)
  }

  for (const rel of modulesIn('src/pages')) {
    const mod = await load(rel);
    const pages = await mod.pages(ctx);
    for (const p of pages) p.source = rel;
    ctx.pages.push(...pages);
  }

  const seen = new Set();
  for (const p of ctx.pages) {
    if (seen.has(p.path)) throw new Error(`duplicate page path ${p.path} (${p.source})`);
    seen.add(p.path);
  }

  const { renderPage } = await load('src/views/layout.mjs');
  for (const p of ctx.pages) write(p.file, await renderPage(ctx, p));

  for (const rel of modulesIn('src/hooks')) {
    const mod = await load(rel);
    await mod.default(ctx);
  }

  console.log(`built ${ctx.pages.length} pages into dist/ in ${Date.now() - started} ms (UND UI ${und.version})`);
}

main().catch((err) => {
  console.error('BUILD FAILED:', err?.stack || err);
  process.exit(1);
});
