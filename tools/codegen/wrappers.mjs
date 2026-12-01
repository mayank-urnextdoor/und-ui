#!/usr/bin/env node
// @ts-check
/**
 * Generates framework wrappers from @und-ui/core's Custom Elements Manifest.
 *
 *   node tools/codegen/wrappers.mjs                 # all targets
 *   node tools/codegen/wrappers.mjs --target react  # one target
 *   node tools/codegen/wrappers.mjs --check         # fail if output would change
 *
 * Writes `packages/<target>/src/generated/`. Never edit generated files by hand.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { getComponents, readManifest } from './manifest.mjs';
import { generators } from './targets.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * @param {{ targets: string[], check: boolean, manifestPath?: string, outRoot?: string }} options
 * @returns {string[]} files that differ (check mode) or were written
 */
export function run({ targets, check, manifestPath, outRoot = join(root, 'packages') }) {
  const manifest = readManifest(manifestPath ?? join(root, 'packages/core/custom-elements.json'));
  const components = getComponents(manifest);
  /** @type {string[]} */
  const changed = [];
  for (const target of targets) {
    const generate = generators[/** @type {keyof typeof generators} */ (target)];
    if (!generate) throw new Error(`Unknown target "${target}"`);
    const outDir = join(outRoot, target, 'src/generated');
    const files = generate(components);
    if (!check) mkdirSync(outDir, { recursive: true });
    for (const [name, contents] of Object.entries(files)) {
      const file = join(outDir, name);
      const current = existsSync(file) ? readFileSync(file, 'utf8') : undefined;
      if (current === contents) continue;
      changed.push(file);
      if (!check) writeFileSync(file, contents);
    }
    // Remove stale files from deleted components.
    if (existsSync(outDir)) {
      for (const name of readdirSync(outDir)) {
        if (name in files) continue;
        const file = join(outDir, name);
        changed.push(file);
        if (!check) rmSync(file);
      }
    }
  }
  return changed;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { values } = parseArgs({
    options: {
      target: { type: 'string', multiple: true },
      check: { type: 'boolean', default: false },
    },
  });
  const targets = values.target ?? Object.keys(generators);
  const changed = run({ targets, check: values.check ?? false });
  if (values.check) {
    if (changed.length > 0) {
      console.error(
        `Generated wrappers are out of date. Run \`pnpm codegen\` and commit:\n${changed.map((f) => `  ${f}`).join('\n')}`,
      );
      process.exit(1);
    }
    console.log(`Wrappers up to date (${targets.join(', ')}).`);
  } else {
    console.log(
      changed.length > 0
        ? `Generated ${changed.length} file(s) for ${targets.join(', ')}.`
        : `Wrappers already up to date (${targets.join(', ')}).`,
    );
  }
}
