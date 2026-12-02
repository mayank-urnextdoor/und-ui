#!/usr/bin/env node
// Packs every publishable package with `pnpm pack` (which rewrites workspace:
// ranges to real versions) and checks each tarball before anything is
// released: contents, package.json publish fields, exports targets, source
// maps, publint and Are the Types Wrong.
//
//   node tools/release/pack.mjs [--out .artifacts/packages] [--no-lint] [--checksums]
//
// Run `pnpm build` first.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, posix, resolve } from 'node:path';
import { CSS_ONLY, listPublishable, repoRoot } from './packages.mjs';
import { parseArgs, run } from './run.mjs';
import { extractEntries, readTarball } from './tarball.mjs';

export const PUBLINT = 'publint@0.3.25';
export const ATTW = '@arethetypeswrong/cli@0.18.5';

const args = parseArgs(process.argv.slice(2));
const out = resolve(repoRoot, typeof args.out === 'string' ? args.out : '.artifacts/packages');
const lint = args['no-lint'] !== true;

/** Paths that must never be published. */
const FORBIDDEN = [
  /(^|\/)(test|tests|__tests__|__snapshots__|__screenshots__|coverage|node_modules|\.turbo|\.cache|\.native-check)\//,
  /\.(test|spec)\.[cm]?[jt]sx?$/,
  /\.tsbuildinfo$/,
  /(^|\/)tsconfig(\.[\w-]+)?\.json$/,
  /(^|\/)(vitest|jest|babel|playwright)\.config\.[cm]?[jt]s$/,
  /(^|\/)\.size-limit\.[cm]?js$/,
  /(^|\/)\.(env|npmrc)(\..*)?$/,
];

const DEP_FIELDS = ['dependencies', 'peerDependencies', 'optionalDependencies'];

/**
 * Known, documented exceptions. @und-ui/react-native is built for bundlers
 * (Metro reads src/ through the "react-native" condition; Vite and esbuild
 * read dist/), and its dist uses extensionless relative imports, which Node's
 * own ESM resolver (and so attw's node16 mode) rejects.
 * @type {Record<string, string[]>}
 */
const ATTW_IGNORE = {
  '@und-ui/react-native': ['internal-resolution-error'],
};

/**
 * The first string target of an exports entry.
 * @param {unknown} node
 * @returns {string}
 */
function firstTarget(node) {
  if (typeof node === 'string') return node;
  if (node && typeof node === 'object') {
    for (const value of Object.values(node)) {
      const found = firstTarget(value);
      if (found) return found;
    }
  }
  return '';
}

/**
 * Returns the export targets as `[subpath, conditionPath, target]`, and checks
 * that `types` comes first wherever it appears.
 * @param {unknown} node
 * @param {string} subpath
 * @param {string[]} trail
 * @param {string[]} problems
 * @returns {Array<[string, string, string]>}
 */
function exportTargets(node, subpath, trail, problems) {
  if (typeof node === 'string') return [[subpath, trail.join('.'), node]];
  if (node === null || typeof node !== 'object') return [];
  const keys = Object.keys(node);
  if (keys.includes('types') && keys[0] !== 'types') {
    problems.push(
      `exports["${subpath}"]${trail.length ? `.${trail.join('.')}` : ''}: "types" must be the first condition`,
    );
  }
  if (keys.includes('default') && keys[keys.length - 1] !== 'default') {
    problems.push(`exports["${subpath}"]: "default" must be the last condition`);
  }
  return keys.flatMap((k) =>
    exportTargets(
      /** @type {Record<string, unknown>} */ (node)[k],
      subpath,
      [...trail, k],
      problems,
    ),
  );
}

/**
 * @param {import('./packages.mjs').Pkg} pkg
 * @param {string} file
 * @returns {string[]}
 */
function checkTarball(pkg, file) {
  /** @type {string[]} */
  const problems = [];
  const entries = readTarball(file);
  const files = new Map(entries.map((e) => [e.path.replace(/^package\//, ''), e.data]));

  for (const path of files.keys()) {
    if (FORBIDDEN.some((re) => re.test(path))) problems.push(`must not be published: ${path}`);
  }
  if (!files.has('LICENSE') && !files.has('LICENSE.md')) problems.push('no LICENSE file');
  if (!files.has('README.md')) problems.push('no README.md');

  const manifest = JSON.parse(files.get('package.json')?.toString('utf8') ?? '{}');
  if (manifest.private) problems.push('package is private');
  if (manifest.version !== pkg.version)
    problems.push(`version ${manifest.version} != ${pkg.version}`);
  if (!manifest.license) problems.push('no license field');
  if (manifest.publishConfig?.access !== 'public')
    problems.push('publishConfig.access is not "public"');
  if (manifest.publishConfig?.provenance !== true)
    problems.push('publishConfig.provenance is not true');
  if (manifest.repository?.directory !== pkg.dir)
    problems.push(`repository.directory is not "${pkg.dir}"`);
  if (!/github\.com\/mayank-urnextdoor\/und-ui/.test(manifest.repository?.url ?? '')) {
    problems.push('repository.url does not point at the GitHub repository (provenance needs it)');
  }
  for (const field of DEP_FIELDS) {
    for (const [dep, range] of Object.entries(manifest[field] ?? {})) {
      if (/^(workspace|link|file|portal):/.test(String(range))) {
        problems.push(`${field}.${dep} is "${range}" in the tarball`);
      }
    }
  }

  // Every export target must exist in the tarball.
  /** @type {Array<[string, string, string]>} */
  const targets = [];
  const exportsField = manifest.exports ?? {};
  const isSubpathMap =
    typeof exportsField === 'object' && Object.keys(exportsField)[0]?.startsWith('.');
  if (isSubpathMap) {
    for (const [subpath, node] of Object.entries(exportsField)) {
      targets.push(...exportTargets(node, subpath, [], problems));
    }
  } else {
    targets.push(...exportTargets(exportsField, '.', [], problems));
  }
  for (const [, , target] of targets) {
    const rel = posix.normalize(target).replace(/^\.\//, '');
    if (rel.includes('*')) {
      const [head = '', tail = ''] = rel.split('*');
      if (![...files.keys()].some((p) => p.startsWith(head) && p.endsWith(tail))) {
        problems.push(`export target ${target} matches no file`);
      }
    } else if (!files.has(rel)) {
      problems.push(`export target ${target} is missing`);
    }
  }
  // Top-level subpath keys are checked by exportTargets through the map's keys.
  for (const key of Object.keys(manifest.exports ?? {})) {
    if (key !== '.' && !key.startsWith('./'))
      problems.push(`exports key "${key}" must start with "./"`);
  }
  for (const field of ['main', 'module', 'types', 'style']) {
    const target = manifest[field];
    if (typeof target === 'string' && !files.has(posix.normalize(target).replace(/^\.\//, ''))) {
      problems.push(`${field} target ${target} is missing`);
    }
  }

  // Source maps must point at sources that ship (or embed them).
  for (const [path, data] of files) {
    if (!path.endsWith('.map')) continue;
    /** @type {{ sources?: string[], sourcesContent?: unknown[] }} */
    const map = JSON.parse(data.toString('utf8'));
    if (map.sourcesContent?.length) continue;
    for (const source of map.sources ?? []) {
      const resolved = posix.normalize(posix.join(posix.dirname(path), source));
      if (!files.has(resolved)) {
        problems.push(`${path} points at ${source}, which is not published`);
        break;
      }
    }
  }
  return problems;
}

function main() {
  const pkgs = listPublishable();
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  /** @type {Record<string, string[]>} */
  const report = {};
  for (const pkg of pkgs) {
    if (!existsSync(pkg.abs)) throw new Error(`missing ${pkg.dir}`);
    run(['pnpm', 'pack', '--pack-destination', out], { cwd: pkg.abs, capture: true });
    const expected = `${pkg.name.replace(/^@/, '').replace('/', '-')}-${pkg.version}.tgz`;
    const file = join(out, expected);
    if (!existsSync(file)) throw new Error(`pnpm pack did not write ${expected}`);
    const problems = checkTarball(pkg, file);

    if (lint) {
      const scratch = join(tmpdir(), `und-pack-${process.pid}-${pkg.name.replace(/\W/g, '_')}`);
      rmSync(scratch, { recursive: true, force: true });
      extractEntries(readTarball(file), scratch);
      const publint = run(
        ['pnpm', 'dlx', PUBLINT, join(scratch, 'package'), '--strict', '--pack', 'false'],
        {
          allowFail: true,
        },
      );
      if (publint.status !== 0) problems.push('publint reported problems (see log above)');
      rmSync(scratch, { recursive: true, force: true });

      if (!CSS_ONLY.has(pkg.name)) {
        // attw only understands JS and declarations: leave out subpaths that
        // map to stylesheets or text files such as llms.txt (wildcard
        // subpaths are skipped by attw itself).
        const cssEntrypoints = Object.entries(pkg.json.exports ?? {})
          .filter(([key, node]) => !key.includes('*') && /\.(s?css|txt)$/.test(firstTarget(node)))
          .map(([key]) => key);
        const attwArgs = [
          'pnpm',
          'dlx',
          ATTW,
          file,
          '--profile',
          'esm-only',
          '--format',
          'table-flipped',
        ];
        if (cssEntrypoints.length) attwArgs.push('--exclude-entrypoints', ...cssEntrypoints);
        const extraRules = ATTW_IGNORE[pkg.name];
        if (extraRules) attwArgs.push('--ignore-rules', ...extraRules);
        const attw = run(attwArgs, { allowFail: true });
        if (attw.status !== 0) problems.push('attw reported problems (see log above)');
      }
    }
    report[`${pkg.name}@${pkg.version}`] = problems;
  }

  if (args.checksums) {
    const lines = readdirSync(out)
      .filter((f) => f.endsWith('.tgz'))
      .sort()
      .map(
        (f) =>
          `${createHash('sha256')
            .update(readFileSync(join(out, f)))
            .digest('hex')}  ${f}`,
      );
    writeFileSync(join(out, 'SHA256SUMS'), `${lines.join('\n')}\n`);
  }

  let failed = 0;
  console.log('\npack-check summary');
  for (const [name, problems] of Object.entries(report)) {
    console.log(`${problems.length ? 'FAIL' : 'ok  '}  ${name}`);
    for (const p of problems) console.log(`        - ${p}`);
    if (problems.length) failed++;
  }
  console.log(`\ntarballs in ${out}`);
  if (failed) {
    console.error(`${failed} package(s) failed the pack checks`);
    process.exit(1);
  }
}

main();
