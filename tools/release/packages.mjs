// The JavaScript packages that are published (npm, GitHub Release tarballs).
// Every non-private workspace package must be listed here; `listPublishable`
// fails if one is missing, so a new package cannot skip the pack checks.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const repoRoot = resolve(fileURLToPath(new URL('../..', import.meta.url)));

/** Workspace-relative directories, in dependency order. */
export const PUBLISHABLE = [
  'packages/tokens',
  'packages/core',
  'packages/css',
  'packages/tailwind',
  'packages/fonts',
  'packages/email',
  'packages/charts',
  'packages/richtext',
  'packages/react',
  'packages/vue',
  'packages/angular',
  'packages/svelte',
  'packages/solid',
  'packages/cli',
  'native/react-native',
];

/** Packages with no JavaScript entry point (CSS, fonts): no type checks apply. */
export const CSS_ONLY = new Set(['@und-ui/css', '@und-ui/tailwind', '@und-ui/fonts']);

/**
 * @typedef {{ dir: string, abs: string, name: string, version: string, json: Record<string, any> }} Pkg
 */

/** @param {string} dir */
export function readPkg(dir) {
  const abs = join(repoRoot, dir);
  const json = JSON.parse(readFileSync(join(abs, 'package.json'), 'utf8'));
  return /** @type {Pkg} */ ({ dir, abs, name: json.name, version: json.version, json });
}

/** @returns {Pkg[]} */
export function listPublishable() {
  const seen = new Set(PUBLISHABLE);
  for (const parent of ['packages', 'apps', 'native']) {
    const base = join(repoRoot, parent);
    if (!existsSync(base)) continue;
    for (const entry of readdirSync(base, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const dir = `${parent}/${entry.name}`;
      const file = join(repoRoot, dir, 'package.json');
      if (!existsSync(file)) continue;
      const json = JSON.parse(readFileSync(file, 'utf8'));
      if (json.private !== true && !seen.has(dir)) {
        throw new Error(
          `${dir} (${json.name}) is public but missing from tools/release/packages.mjs`,
        );
      }
    }
  }
  return PUBLISHABLE.map(readPkg);
}
