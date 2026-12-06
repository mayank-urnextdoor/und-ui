#!/usr/bin/env node
// Installs the packed tarballs into a throwaway consumer project with each
// package manager (npm, pnpm, yarn classic, yarn berry, bun), then runs a
// Node import smoke test and type-checks a TypeScript smoke file against the
// published declarations. Consumer projects live in the OS temp directory,
// never inside the repository.
//
//   node tools/release/install-matrix.mjs [--packages .artifacts/packages]
//     [--managers npm,pnpm,yarn-classic,yarn-berry,bun] [--require] [--keep]
//
// Run `node tools/release/pack.mjs` first. Managers that are not installed are
// skipped and reported; `--require` turns a skipped manager into a failure (CI).
// yarn runs through corepack, pinned below. @und-ui/react-native is left out:
// its peers (react-native, Reanimated) are a native toolchain, and its own CI
// covers it.
import { mkdtempSync, readdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { listPublishable, repoRoot } from './packages.mjs';
import { parseArgs, run } from './run.mjs';
import { readTarball } from './tarball.mjs';

const YARN_CLASSIC = 'yarn@1.22.22';
const YARN_BERRY = 'yarn@4.19.0';

const args = parseArgs(process.argv.slice(2));
const tarballDir = resolve(
  repoRoot,
  typeof args.packages === 'string' ? args.packages : '.artifacts/packages',
);
const ALL = ['npm', 'pnpm', 'yarn-classic', 'yarn-berry', 'bun'];
const managers =
  typeof args.managers === 'string' ? args.managers.split(',').map((m) => m.trim()) : ALL;
for (const m of managers) if (!ALL.includes(m)) throw new Error(`unknown manager ${m}`);

const SKIP = new Set(['@und-ui/react-native']);

/** Third-party packages the smoke project needs (framework peers and TypeScript). */
const THIRD_PARTY = [
  'typescript',
  'react',
  'react-dom',
  '@types/react',
  'vue',
  'svelte',
  'solid-js',
  '@solidjs/web',
  '@angular/core',
  '@angular/common',
  '@angular/forms',
  '@angular/platform-browser',
  'rxjs',
  'tailwindcss',
];

/** Versions come from the repo's own devDependencies, so they never drift. */
function thirdPartyVersions() {
  const root = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));
  const sources = [root, ...listPublishable().map((p) => p.json)];
  /** @type {Record<string, string>} */
  const out = {};
  for (const name of THIRD_PARTY) {
    const range = sources
      .map((s) => s.devDependencies?.[name] ?? s.dependencies?.[name])
      .find((r) => typeof r === 'string' && !r.startsWith('workspace:'));
    if (!range) throw new Error(`no version for ${name} in the repo's package.json files`);
    out[name] = range;
  }
  return out;
}

/** @returns {Record<string, string>} package name -> file: spec */
function tarballSpecs() {
  /** @type {Record<string, string>} */
  const specs = {};
  for (const file of readdirSync(tarballDir).filter((f) => f.endsWith('.tgz'))) {
    const abs = join(tarballDir, file);
    const manifest = readTarball(abs).find((e) => e.path === 'package/package.json');
    if (!manifest) throw new Error(`${file} has no package/package.json`);
    const { name } = JSON.parse(manifest.data.toString('utf8'));
    if (SKIP.has(name)) continue;
    specs[name] = `file:${abs.replace(/\\/g, '/')}`;
  }
  const expected = listPublishable()
    .map((p) => p.name)
    .filter((n) => !SKIP.has(n));
  const missing = expected.filter((n) => !specs[n]);
  if (missing.length) throw new Error(`no tarball for ${missing.join(', ')} in ${tarballDir}`);
  return specs;
}

const SMOKE_TS = `// Type-checks the published declarations of every package.
import * as core from '@und-ui/core';
import '@und-ui/core/button.js';
import { tokens, cssVar, themes } from '@und-ui/tokens';
import { button, emailTokens } from '@und-ui/email';
import emailTable from '@und-ui/email/tokens';
import { UndChart, niceDomain } from '@und-ui/charts';
import '@und-ui/charts/chart.js';
import { UndRichTextEditor } from '@und-ui/richtext';
import '@und-ui/richtext/rich-text-editor.js';
import { UndButton as ReactButton } from '@und-ui/react';
import { UndButton as VueButton } from '@und-ui/vue';
import { UndButton as NgButton } from '@und-ui/angular';
import { UndCheckboxValueAccessor } from '@und-ui/angular/forms';
import { undTagNames as svelteTags } from '@und-ui/svelte';
import { undTagNames as solidTags } from '@und-ui/solid';
import { loadCatalog } from '@und-ui/cli';
// Optional subpaths: the wrappers of the optional peers @und-ui/charts and @und-ui/richtext.
import { UndChart as ReactChart } from '@und-ui/react/charts';
import { UndRichTextEditor as VueEditor, undRichtextTagNames } from '@und-ui/vue/richtext';
import { UND_UI_CHARTS_COMPONENTS } from '@und-ui/angular/charts';
import { UND_UI_RICHTEXT_FORMS } from '@und-ui/angular/richtext/forms';
import { undChartsTagNames as svelteCharts } from '@und-ui/svelte/charts';
import { undRichtextTagNames as solidEditors } from '@und-ui/solid/richtext';
import type { SvelteHTMLElements } from 'svelte/elements';
import type { JSX as SolidJSX } from '@solidjs/web/jsx-runtime';

const el: core.UndButton = document.createElement('und-button');
const chart: UndChart = document.createElement('und-chart');
const ticks: number[] = niceDomain(0, 10).ticks;
const editor: UndRichTextEditor = document.createElement('und-rich-text-editor');
const html: string = button({ label: 'Save', href: 'https://example.com' });
const accent: string = emailTokens('ujala', 'light').color.accent;
const dark: string = emailTable.raat.dark.color.canvas;
const name: string = cssVar('color.text');
const first: string = svelteTags[0];
const second: string = solidTags[0];
const cliTag: string = loadCatalog().components[0]!.tag;
// The svelte and solid packages augment the frameworks' element typings.
const svelteProps: SvelteHTMLElements['und-button'] = { variant: 'solid', 'loading-label': 'Saving' };
const solidProps: SolidJSX.IntrinsicElements['und-button'] = { variant: 'solid', 'prop:loading': true };
const svelteChart: SvelteHTMLElements['und-chart'] = { type: 'bar', stacked: true };
export const extras = [ReactChart, VueEditor, undRichtextTagNames, UND_UI_CHARTS_COMPONENTS, UND_UI_RICHTEXT_FORMS, svelteCharts, solidEditors, svelteChart];
export const smoke = [chart, ticks, editor, svelteProps, solidProps, el, html, accent, dark, name, first, second, cliTag, tokens, themes, ReactButton, VueButton, NgButton, UndCheckboxValueAccessor];
`;

const SMOKE_MJS = `// Imports the runtime entry points in Node and resolves the CSS ones.
import assert from 'node:assert/strict';
import { tokens, themes } from '@und-ui/tokens';
import { button } from '@und-ui/email';
import emailTable from '@und-ui/email/tokens';

assert.ok(tokens && themes.length > 0, 'tokens');
assert.match(button({ label: 'Save', href: 'https://example.com' }), /<table/i, 'email button');
assert.ok(emailTable.ujala.light.color.accent.startsWith('#'), 'email tokens');

const core = await import('@und-ui/core');
assert.equal(typeof core.UndButton, 'function', 'core exports UndButton');

const cli = await import('@und-ui/cli');
assert.ok(cli.loadCatalog().components.some((c) => c.tag === 'und-button'), 'cli catalog');

for (const spec of ['@und-ui/react/charts', '@und-ui/vue/richtext', '@und-ui/angular/richtext/forms']) {
  assert.ok(import.meta.resolve(spec).startsWith('file:'), spec);
}

const charts = await import('@und-ui/charts');
assert.deepEqual(charts.niceDomain(0, 10, 5).domain, [0, 10], 'charts scale helpers');

for (const spec of [
  '@und-ui/core/custom-elements.json',
  '@und-ui/charts/custom-elements.json',
  '@und-ui/richtext/custom-elements.json',
  '@und-ui/css',
  '@und-ui/css/und.css',
  '@und-ui/tokens/css',
  '@und-ui/tailwind',
  '@und-ui/tailwind/theme.css',
  '@und-ui/fonts',
  '@und-ui/email/ujala.css',
  '@und-ui/cli/llms.txt',
]) {
  const url = import.meta.resolve(spec);
  assert.ok(url.startsWith('file:'), spec);
}
console.log('runtime smoke ok');
`;

const TSCONFIG = {
  compilerOptions: {
    target: 'ES2022',
    module: 'NodeNext',
    moduleResolution: 'NodeNext',
    lib: ['ES2023', 'DOM', 'DOM.Iterable'],
    strict: true,
    noEmit: true,
    skipLibCheck: false,
    types: [],
  },
  files: ['smoke.ts'],
};

/** @param {string} cmd */
function available(cmd) {
  return run([cmd, '--version'], { capture: true, allowFail: true }).status === 0;
}

/**
 * @param {string} pm
 * @returns {{ install: string[], exec: (bin: string[]) => string[], ok: boolean }}
 */
function managerCommands(pm) {
  switch (pm) {
    case 'npm':
      return {
        ok: true,
        install: ['npm', 'install', '--no-audit', '--no-fund', '--loglevel=error'],
        exec: (bin) => ['npx', '--no-install', ...bin],
      };
    case 'pnpm':
      return {
        ok: available('pnpm'),
        install: ['pnpm', 'install', '--no-frozen-lockfile'],
        exec: (bin) => ['pnpm', 'exec', ...bin],
      };
    case 'yarn-classic':
      return {
        ok: available('corepack'),
        install: [
          'corepack',
          YARN_CLASSIC,
          'install',
          '--non-interactive',
          '--no-progress',
          '--network-concurrency',
          '4',
        ],
        exec: (bin) => ['corepack', YARN_CLASSIC, 'run', ...bin],
      };
    case 'yarn-berry':
      return {
        ok: available('corepack'),
        install: ['corepack', YARN_BERRY, 'install'],
        exec: (bin) => ['corepack', YARN_BERRY, 'run', ...bin],
      };
    case 'bun':
      return {
        ok: available('bun'),
        install: ['bun', 'install'],
        exec: (bin) => ['bun', 'x', '--bun', ...bin],
      };
    default:
      throw new Error(pm);
  }
}

/**
 * @param {string} pm
 * @param {Record<string, string>} specs
 * @param {Record<string, string>} third
 */
function writeConsumer(pm, specs, third) {
  const dir = mkdtempSync(join(tmpdir(), `und-matrix-${pm}-`));
  /** @type {Record<string, any>} */
  const pkg = {
    name: 'und-ui-install-smoke',
    version: '0.0.0',
    private: true,
    type: 'module',
    dependencies: { ...specs, ...third },
  };
  // The wrappers depend on @und-ui/core by version; point every internal
  // dependency at its tarball, because nothing is on the registry yet.
  if (pm === 'npm') pkg.overrides = { ...specs };
  if (pm === 'bun') pkg.overrides = { ...specs };
  if (pm.startsWith('yarn')) pkg.resolutions = { ...specs };
  if (pm === 'pnpm') {
    const lines = Object.entries(specs).map(([n, s]) => `  '${n}': '${s}'`);
    writeFileSync(join(dir, 'pnpm-workspace.yaml'), `overrides:\n${lines.join('\n')}\n`);
  }
  if (pm === 'yarn-berry') {
    writeFileSync(
      join(dir, '.yarnrc.yml'),
      'nodeLinker: node-modules\nenableImmutableInstalls: false\nenableTelemetry: false\n',
    );
    // An empty lockfile marks this directory as the project root.
    writeFileSync(join(dir, 'yarn.lock'), '');
  }
  writeFileSync(join(dir, 'package.json'), `${JSON.stringify(pkg, null, 2)}\n`);
  writeFileSync(join(dir, 'tsconfig.json'), `${JSON.stringify(TSCONFIG, null, 2)}\n`);
  writeFileSync(join(dir, 'smoke.ts'), SMOKE_TS);
  writeFileSync(join(dir, 'smoke.mjs'), SMOKE_MJS);
  return dir;
}

function main() {
  const specs = tarballSpecs();
  const third = thirdPartyVersions();
  /** @type {Array<[string, string]>} */
  const results = [];
  const env = {
    ...process.env,
    COREPACK_ENABLE_DOWNLOAD_PROMPT: '0',
    COREPACK_ENABLE_STRICT: '0',
    YARN_ENABLE_TELEMETRY: '0',
  };
  for (const pm of managers) {
    const cmds = managerCommands(pm);
    if (!cmds.ok) {
      results.push([pm, 'skipped (not installed)']);
      continue;
    }
    const dir = writeConsumer(pm, specs, third);
    try {
      console.log(`\n=== ${pm} (${dir})`);
      run(cmds.install, { cwd: dir, env });
      run(['node', 'smoke.mjs'], { cwd: dir, env });
      run(cmds.exec(['tsc', '-p', 'tsconfig.json']), { cwd: dir, env });
      results.push([pm, 'ok']);
    } catch (error) {
      results.push([pm, `FAILED: ${/** @type {Error} */ (error).message}`]);
    } finally {
      if (args.keep !== true) rmSync(dir, { recursive: true, force: true });
    }
  }

  console.log('\ninstall matrix summary');
  for (const [pm, status] of results) console.log(`  ${pm.padEnd(13)} ${status}`);
  const failed = results.filter(
    ([, s]) => s.startsWith('FAILED') || (args.require === true && s.startsWith('skipped')),
  );
  if (failed.length) {
    console.error(`${failed.length} package manager(s) failed`);
    process.exit(1);
  }
}

main();
