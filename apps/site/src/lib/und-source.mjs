// Stage the built UND UI library from this monorepo's workspace packages into .cache/und-ui/
// (the layout the rest of the build reads) and return its manifest. Runs at the start of every
// build, so the site always shows the library at the same commit. Build the packages first:
//
//   pnpm turbo run build --filter @und-ui/site...      (builds core, css, tokens, fonts, then the site)
//
// The staged tree is published under dist/und/<version>/ (self-hosted, immutable URL).

import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

export const UND_DIR = '.cache/und-ui';

const noMaps = (src) => !src.endsWith('.map') && !src.endsWith('.d.ts');

export function stageUnd(siteRoot) {
  const repo = join(siteRoot, '..', '..');
  const out = join(siteRoot, UND_DIR);
  const need = (rel) => {
    const p = join(repo, rel);
    if (!existsSync(p)) throw new Error(`und-source: missing ${rel} (build the workspace packages first: pnpm turbo run build --filter @und-ui/site...)`);
    return p;
  };

  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const copy = (from, to, filter = noMaps) => cpSync(need(from), join(out, to), { recursive: true, filter });

  copy('packages/core/dist/cdn', 'core/cdn');
  copy('packages/core/custom-elements.json', 'custom-elements.json');
  copy('packages/css/dist', 'css');
  copy('packages/tokens/dist/css', 'tokens/css');
  copy('packages/fonts/css', 'fonts/css');
  copy('packages/fonts/files', 'fonts/files');
  copy('specs/components', 'specs/components');
  copy('docs', 'docs', (src) => !/[\\/]adr(?:[\\/]|$)/.test(src));
  copy('packages/core/CHANGELOG.md', 'CHANGELOG.md');
  // The theme generator (added by @und-ui/tokens/generate) is optional: the theme builder page
  // uses it when it exists and falls back to its own small generator otherwise.
  const gen = ['packages/tokens/dist/generate', 'packages/tokens/dist/lib/generate'].find((p) => existsSync(join(repo, p)));
  if (gen) cpSync(join(repo, gen), join(out, 'tokens/generate'), { recursive: true, filter: noMaps });

  const readJson = (rel) => JSON.parse(readFileSync(need(rel), 'utf8'));
  const packages = {};
  for (const dir of readdirSync(join(repo, 'packages'))) {
    const p = join(repo, 'packages', dir, 'package.json');
    if (!existsSync(p)) continue;
    const j = JSON.parse(readFileSync(p, 'utf8'));
    if (!j.private) packages[j.name] = j.version;
  }
  const rn = join(repo, 'native/react-native/package.json');
  if (existsSync(rn)) {
    const j = JSON.parse(readFileSync(rn, 'utf8'));
    packages[j.name] = j.version;
  }

  const cem = readJson('packages/core/custom-elements.json');
  const tags = new Set();
  for (const m of cem.modules ?? []) for (const d of m.declarations ?? []) if (d.tagName) tags.add(d.tagName);

  let commit = process.env.GITHUB_SHA ? process.env.GITHUB_SHA.slice(0, 7) : 'unknown';
  try {
    commit = execFileSync('git', ['-C', repo, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    // not a git checkout: keep the fallback
  }

  const tokensCss = readFileSync(join(out, 'tokens/css/tokens.css'), 'utf8');
  const tokenCount = new Set([...tokensCss.matchAll(/(--und-[a-z0-9-]+)\s*:/g)].map((m) => m[1])).size;
  const themeFiles = existsSync(join(out, 'tokens/css/themes'))
    ? readdirSync(join(out, 'tokens/css/themes')).filter((f) => f.endsWith('.css'))
    : [];

  const manifest = {
    version: readJson('packages/core/package.json').version,
    commit,
    syncedAt: new Date().toISOString().slice(0, 10),
    counts: {
      elements: tags.size,
      specs: readdirSync(join(out, 'specs/components')).filter((f) => f.endsWith('.yaml')).length,
      packages: Object.keys(packages).length,
      // ujala is built into base.css; every other theme ships as tokens/css/themes/<id>.css.
      themes: themeFiles.filter((f) => f !== 'ujala.css').length + 1,
      tokens: tokenCount,
    },
    packages,
    files: {
      autoloader: 'core/cdn/autoloader.js',
      allJs: 'core/cdn/all.js',
      tokensCss: 'tokens/css/tokens.css',
      baseCss: 'tokens/css/base.css',
      undCss: 'css/und.css',
      undefinedCss: 'css/undefined.css',
      fontsCss: 'fonts/css/inter.css',
      // The official theme generator, when @und-ui/tokens ships one (browser ES module).
      ...(gen && existsSync(join(out, 'tokens/generate/index.js')) ? { generator: 'tokens/generate/index.js' } : {}),
    },
  };
  for (const [k, rel] of Object.entries(manifest.files)) {
    if (!existsSync(join(out, rel))) throw new Error(`und-source: ${k} -> ${rel} not found`);
  }
  writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  return manifest;
}
