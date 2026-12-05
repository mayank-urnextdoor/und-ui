#!/usr/bin/env node
// @ts-check
/**
 * CEM drift check (run after `pnpm build`):
 *
 * 1. Each element package's `custom-elements.json` must match what the build just
 *    produced (no uncommitted changes), so the committed API contract is real.
 * 2. Generated wrappers must match the manifest (`wrappers.mjs --check`).
 * 3. In a pull request (GITHUB_BASE_REF or UND_BASE_REF set), a change to the
 *    manifest requires a new changeset, because it changes the public API.
 */
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { run } from './codegen/wrappers.mjs';
import { generators } from './codegen/targets.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFESTS = ['core', 'charts', 'richtext'].map((p) => `packages/${p}/custom-elements.json`);

/** @param {string[]} args */
const git = (args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();

/** @type {string[]} */
const failures = [];

for (const MANIFEST of MANIFESTS) {
  if (!git(['status', '--porcelain', '--', MANIFEST])) continue;
  failures.push(
    `${MANIFEST} differs from the committed version. The public API changed: commit the regenerated manifest (and add a changeset).`,
  );
}

const stale = run({ targets: Object.keys(generators), check: true });
if (stale.length > 0) {
  failures.push(
    `Generated wrappers are out of date. Run \`pnpm codegen\` and commit:\n${stale.map((f) => `    ${f}`).join('\n')}`,
  );
}

const base = process.env.UND_BASE_REF || process.env.GITHUB_BASE_REF;
if (base) {
  const range = `origin/${base}...HEAD`;
  const changed = git(['diff', '--name-only', range]).split('\n').filter(Boolean);
  const added = git(['diff', '--name-only', '--diff-filter=A', range]).split('\n').filter(Boolean);
  const manifestChanged = MANIFESTS.find((m) => changed.includes(m));
  const hasChangeset = added.some(
    (file) => /^\.changeset\/[^/]+\.md$/.test(file) && !file.endsWith('README.md'),
  );
  if (manifestChanged && !hasChangeset) {
    failures.push(
      `${manifestChanged} changed in this pull request without a changeset. Run \`pnpm changeset\`.`,
    );
  }
}

if (failures.length > 0) {
  console.error(`CEM drift check failed:\n${failures.map((f) => `  - ${f}`).join('\n')}`);
  process.exit(1);
}
console.log('CEM drift check passed: manifest committed, wrappers in sync.');
