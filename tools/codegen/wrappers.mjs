#!/usr/bin/env node
// @ts-check
/**
 * Generates framework wrappers from the Custom Elements Manifests of @und-ui/core
 * and the optional element packages (@und-ui/charts, @und-ui/richtext).
 *
 *   node tools/codegen/wrappers.mjs                 # all targets
 *   node tools/codegen/wrappers.mjs --target react  # one target
 *   node tools/codegen/wrappers.mjs --check         # fail if output would change
 *
 * Writes `packages/<target>/src/generated/` (core) and
 * `packages/<target>/src/generated/<entry>/` (one per optional package, shipped
 * as the `@und-ui/<target>/<entry>` subpath with the package as an optional
 * peer dependency). Never edit generated files by hand.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { getComponents, readManifest } from './manifest.mjs';
import { generators } from './targets.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * Every manifest the wrappers are generated from. `entry` is the subpath of the
 * framework packages (`@und-ui/react/charts`); the main entry has none.
 * @typedef {{ packageName: string, manifest: string, entry?: string }} ManifestSource
 * @type {readonly ManifestSource[]}
 */
export const MANIFESTS = [
  { packageName: '@und-ui/core', manifest: 'packages/core/custom-elements.json' },
  {
    packageName: '@und-ui/charts',
    manifest: 'packages/charts/custom-elements.json',
    entry: 'charts',
  },
  {
    packageName: '@und-ui/richtext',
    manifest: 'packages/richtext/custom-elements.json',
    entry: 'richtext',
  },
];

/**
 * @param {{ targets: string[], check: boolean, manifestPath?: string, outRoot?: string, sources?: readonly ManifestSource[] }} options
 *   `manifestPath` replaces the core manifest and skips the optional packages (tests).
 * @returns {string[]} files that differ (check mode) or were written
 */
export function run({
  targets,
  check,
  manifestPath,
  outRoot = join(root, 'packages'),
  sources = manifestPath ? [{ packageName: '@und-ui/core', manifest: manifestPath }] : MANIFESTS,
}) {
  const entries = new Set(MANIFESTS.flatMap((m) => (m.entry ? [m.entry] : [])));
  /** @type {string[]} */
  const changed = [];
  for (const source of sources) {
    const { packageName, entry } = source;
    const components = getComponents(readManifest(resolve(root, source.manifest)), {
      packageName,
    });
    for (const target of targets) {
      const generate = generators[/** @type {keyof typeof generators} */ (target)];
      if (!generate) throw new Error(`Unknown target "${target}"`);
      const outDir = join(outRoot, target, 'src/generated', entry ?? '');
      const files = generate(components, { entry, packageName });
      changed.push(...write(outDir, files, check, entry ? new Set() : entries));
    }
  }
  return changed;
}

/**
 * Writes (or compares) one generated directory and removes stale files.
 * @param {string} outDir
 * @param {Record<string, string>} files
 * @param {boolean} check
 * @param {Set<string>} keep  Subdirectories owned by other entries
 */
function write(outDir, files, check, keep) {
  /** @type {string[]} */
  const changed = [];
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
      if (name in files || keep.has(name)) continue;
      const file = join(outDir, name);
      changed.push(file);
      if (!check) rmSync(file, { recursive: statSync(file).isDirectory() });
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
