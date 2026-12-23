#!/usr/bin/env node
// @ts-check
/**
 * Builds @und-ui/css without a CSS toolchain:
 * - dist/und.css: src/index.css with local @import url('./x.css') inlined
 *   (one request for CDN users);
 * - dist/**: every source file copied as-is;
 * - dist/<name>.css: one standalone entry per file in src/components/ (the
 *   layer order plus that component), so a page or bundler loads only the
 *   components it uses: `@und-ui/css/base.css` + `@und-ui/css/button.css`.
 *
 * Every CSS file in dist/ is then minified with the same conservative pass
 * @und-ui/core uses for its `css` templates (comments and whitespace go;
 * strings stay). The third-party attribution header survives once per file.
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { minifyCss } from '../../core/scripts/minify-css.mjs';

const pkg = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(pkg, 'src');
const dist = join(pkg, 'dist');

/**
 * @param {string} file
 * @param {Set<string>} seen
 * @returns {string}
 */
function inline(file, seen = new Set()) {
  if (seen.has(file)) return '';
  seen.add(file);
  const css = readFileSync(file, 'utf8');
  return css.replace(
    /@import url\(['"](\.[^'"]+)['"]\);\n?/g,
    (_match, /** @type {string} */ path) => `${inline(join(dirname(file), path), seen).trim()}\n`,
  );
}

// Retries: on Windows a scanner or watcher can briefly lock a just-written file.
rmSync(dist, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
mkdirSync(dist, { recursive: true });
cpSync(src, dist, { recursive: true });
const index = readFileSync(join(src, 'index.css'), 'utf8');
writeFileSync(join(dist, 'und.css'), inline(join(src, 'index.css')));

// The same order statement as index.css: a component file loaded on its own
// (or first) must not define the layer order by accident.
const layers = index.match(/^@layer [^{;]+;$/m)?.[0];
if (!layers) throw new Error('src/index.css must start with an @layer order statement');
const components = readdirSync(join(src, 'components')).filter((name) => name.endsWith('.css'));
for (const name of components) {
  const out = join(dist, name);
  if (existsSync(out)) throw new Error(`dist/${name} already exists; rename the component file`);
  if (!index.includes(`url('./components/${name}')`)) {
    throw new Error(`src/components/${name} is missing from src/index.css`);
  }
  const css = readFileSync(join(src, 'components', name), 'utf8');
  writeFileSync(
    out,
    `${layers}

${css}`,
  );
}
const NOTICE =
  '/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */';

/**
 * @param {string} dir
 * @returns {Generator<string>}
 */
function* cssFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* cssFiles(path);
    else if (entry.name.endsWith('.css')) yield path;
  }
}

let before = 0;
let after = 0;
for (const file of cssFiles(dist)) {
  const css = readFileSync(file, 'utf8');
  // minifyCss moves every line break to the end of its output.
  let body = minifyCss(css).trim();
  // und.css inlines base.css, which repeats the layer order statement.
  const order = minifyCss(layers);
  const first = body.indexOf(order);
  if (first !== -1) {
    const at = first + order.length;
    body = body.slice(0, at) + body.slice(at).replaceAll(order, '');
  }
  const next = `${css.includes(NOTICE) ? `${NOTICE}\n` : ''}${body}\n`;
  before += css.length;
  after += next.length;
  writeFileSync(file, next);
}
console.log(`Minified dist CSS: ${before} -> ${after} bytes.`);
console.log(`Built dist/und.css and ${components.length} per-component entries`);
