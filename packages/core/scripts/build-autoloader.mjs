#!/usr/bin/env node
// @ts-check
/**
 * Runs at the end of `build`, after the Custom Elements Manifest is written:
 *
 * 1. dist/autoloader.js (+ .d.ts): the autoloader with a static map from every
 *    tag in custom-elements.json to its entry module, `() => import('./x.js')`.
 *    Static string literals only, so it is CSP-safe and bundlers can split it.
 * 2. dist/cdn/: a self-contained, minified ES module build for <script> tags
 *    and static hosting (CDN, PHP, Django, Rails). Lit and Floating UI are
 *    bundled; the element entries and the autoloader share one copy of the
 *    runtime through common chunks, so a page loads only the elements it
 *    uses and never two copies of the runtime. cdn/all.js is the "everything"
 *    file.
 *
 *   node scripts/build-autoloader.mjs
 *
 * New components need nothing here: they appear in the manifest.
 */
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { ELEMENT_MODULE, staticLazyImports } from './static-lazy-imports.mjs';

const pkg = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(pkg, 'dist');

/** @returns {{ tag: string, file: string }[]} sorted by tag */
export function readElements(manifestPath = join(pkg, 'custom-elements.json')) {
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  /** @type {Map<string, string>} */
  const tags = new Map();
  for (const mod of manifest.modules ?? []) {
    for (const declaration of mod.declarations ?? []) {
      if (!declaration.customElement || !declaration.tagName) continue;
      const tag = /** @type {string} */ (declaration.tagName);
      // Same convention as the wrappers: <und-x> is defined by `@und-ui/core/x.js`.
      tags.set(tag, `${tag.replace(/^und-/, '')}.js`);
    }
  }
  return [...tags].map(([tag, file]) => ({ tag, file })).sort((a, b) => a.tag.localeCompare(b.tag));
}

const HEADER = `// GENERATED FILE. DO NOT EDIT.
// Source: custom-elements.json, via scripts/build-autoloader.mjs.`;

/** @param {{ tag: string, file: string }[]} elements */
export function autoloaderSource(elements) {
  const entries = elements
    .map(({ tag, file }) => `  '${tag}': () => import('./${file}'),`)
    .join('\n');
  return `${HEADER}
/**
 * Loads only the UND UI elements a page uses: finds undefined <und-*> elements
 * (now and as they are added) and imports their modules.
 *
 *   <script type="module" src=".../@und-ui/core/dist/cdn/autoloader.js"></script>
 */
import { createAutoloader } from './internal/autoload.js';

const autoloader = createAutoloader({
${entries}
});

/** Scans a tree (for example your own shadow root) and watches it for new elements. */
export const discover = autoloader.discover;

if (typeof document !== 'undefined') void discover(document);
`;
}

const DECLARATIONS = `${HEADER}
import type { AutoloadRoot } from './internal/autoload.js';
export type { AutoloadRoot } from './internal/autoload.js';
/**
 * Loads the modules of every undefined \`<und-*>\` element in \`root\`, then
 * watches \`root\` for new ones. The document is scanned on import.
 */
export declare const discover: (root?: AutoloadRoot) => Promise<void>;
`;

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const elements = readElements();
  const missing = elements.filter(({ file }) => !existsSync(join(dist, file)));
  if (missing.length > 0) {
    throw new Error(
      `No entry module for ${missing.map((m) => `<${m.tag}> (dist/${m.file})`).join(', ')}. ` +
        'Every element needs src/<name>.ts that defines it.',
    );
  }
  writeFileSync(join(dist, 'autoloader.js'), autoloaderSource(elements));
  writeFileSync(join(dist, 'autoloader.d.ts'), DECLARATIONS);

  const cdn = join(dist, 'cdn');
  rmSync(cdn, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  /** @type {import('esbuild').BuildOptions} */
  const options = {
    outdir: cdn,
    bundle: true,
    splitting: true,
    format: 'esm',
    platform: 'browser',
    target: 'es2022',
    minify: true,
    chunkNames: 'chunks/[hash]',
    legalComments: 'eof',
    logLevel: 'warning',
  };
  // The autoloader and the element entries share chunks: one runtime per page.
  await build({
    ...options,
    entryPoints: ['autoloader.js', ...elements.map((e) => e.file)].map((f) => join(dist, f)),
  });
  // all.js is its own build: one file (plus the lazy fallbacks) instead of
  // splitting every element into a chunk shared with it, which would cost the
  // autoloader an extra request per element. Use one or the other on a page.
  // Its parts that load on first use are already in it, so they are bundled
  // as static imports (see static-lazy-imports.mjs).
  await build({
    ...options,
    entryPoints: [join(dist, 'all.js')],
    plugins: [
      {
        name: 'und-static-lazy-imports',
        setup(b) {
          b.onLoad({ filter: ELEMENT_MODULE }, (args) => ({
            contents: staticLazyImports(readFileSync(args.path, 'utf8'), args.path),
            loader: 'js',
            resolveDir: dirname(args.path),
          }));
        },
      },
    ],
  });
  console.log(`Built dist/autoloader.js (${elements.length} elements) and dist/cdn/`);
}
