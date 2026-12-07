/**
 * Build: validate sources, resolve every context, write dist/, then compile
 * the generator library (dist/lib) with tsc.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAll, defaultFontSources } from '../src/build/index.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const started = Date.now();

rmSync(dist, { recursive: true, force: true });
const { files, stats } = await buildAll(root);
for (const [rel, content] of Object.entries(files)) {
  const path = join(dist, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}
// The default theme's web font (referenced by css/base.css and css/tokens.css as ../fonts/*).
mkdirSync(join(dist, 'fonts'), { recursive: true });
for (const [name, src] of Object.entries(defaultFontSources(root)))
  copyFileSync(src, join(dist, 'fonts', name));

execFileSync(
  process.execPath,
  [join(root, 'node_modules', 'typescript', 'bin', 'tsc'), '-p', join(root, 'tsconfig.build.json')],
  {
    stdio: 'inherit',
  },
);

console.log(
  `Built ${Object.keys(files).length} files + dist/lib in ${Date.now() - started}ms: ${stats.tokens} tokens per context, ${stats.contexts} colour contexts, ${stats.cssProperties} CSS custom properties.`,
);
