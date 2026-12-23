/**
 * "Load only what you use": bundles one-component consumers of every framework
 * package with esbuild and checks that they contain that element and no other,
 * within a byte budget; checks the generated autoloader map and the per-file
 * CSS entries. Reads the built packages (turbo builds them first).
 *
 * Everything is derived from custom-elements.json, so new components are
 * covered without editing this file.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';
import { beforeAll, describe, expect, it } from 'vitest';
import { getComponents, readManifest } from '../codegen/manifest.mjs';
import { MANIFESTS } from '../codegen/wrappers.mjs';
import { minifyCss } from '../../packages/core/scripts/minify-css.mjs';

const tools = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packages = join(tools, '../packages');
const components = getComponents(readManifest(join(packages, 'core/custom-elements.json')));
/** The optional element packages, wrapped by the `@und-ui/<framework>/<entry>` subpaths. */
const extras = MANIFESTS.filter((m) => m.entry).map((m) => ({
  entry: /** @type {string} */ m.entry,
  components: getComponents(readManifest(join(tools, '..', m.manifest)), {
    packageName: m.packageName,
  }),
}));
const extraComponents = extras.flatMap((e) => e.components);
// Every UND element, so a stray chart or editor in a core bundle is caught too.
const allTags = [...components, ...extraComponents].map((c) => c.tagName);

/** Framework peers stay external: we measure UND UI, not React. */
const external = ['react', 'react/*', 'react-dom', 'vue', '@angular/*', 'rxjs', 'rxjs/*', 'tslib'];

interface Output {
  text: string;
  gzip: number;
}

/**
 * Bundles many consumers in one esbuild pass (one parse of the packages):
 * each entry is a separate bundle of what loads up front. Modules loaded with
 * `import()` on first use (the invoker commands fallback, the bottom sheet of
 * select-likes, power search's filter controls, markdown's code blocks) stay
 * external, as an app build splits them into their own chunks (and like the
 * size-limit budgets). Inlining them would count them up front and wrap every
 * module they share with the entry in esbuild's lazy-init glue.
 */
async function bundleAll(consumers: Record<string, string>): Promise<Map<string, Output>> {
  const result = await build({
    entryPoints: Object.keys(consumers).map((name) => ({ in: `consumer:${name}`, out: name })),
    plugins: [
      {
        name: 'consumers',
        setup(b) {
          b.onResolve({ filter: /^consumer:/ }, (args) => ({
            path: args.path.slice('consumer:'.length),
            namespace: 'consumer',
          }));
          b.onLoad({ filter: /.*/, namespace: 'consumer' }, (args) => ({
            contents: consumers[args.path],
            resolveDir: tools,
            loader: 'js',
          }));
        },
      },
      {
        name: 'first-use-imports',
        setup(b) {
          b.onResolve({ filter: /.*/ }, (args) =>
            args.kind === 'dynamic-import' ? { path: args.path, external: true } : undefined,
          );
        },
      },
    ],
    outdir: join(tools, '.bundles'),
    bundle: true,
    minify: true,
    format: 'esm',
    platform: 'browser',
    write: false,
    external,
    logLevel: 'silent',
  });
  const outputs = new Map<string, Output>();
  for (const file of result.outputFiles) {
    const name = basename(file.path, '.js');
    outputs.set(name, { text: file.text, gzip: gzipSync(file.text).length });
  }
  return outputs;
}

/** Tag names that appear as string literals (`static tagName = 'und-x'`). */
const tagsIn = (text: string): string[] =>
  allTags.filter((tag) => new RegExp(`["'\`]${tag}["'\`]`).test(text));

type Case = (c: (typeof components)[number]) => string;
const short = (tag: string): string => tag.replace(/^und-/, '');

/** One consumer per way of using one component. */
const consumers: Record<string, Case> = {
  'core entry': (c) => `import '${c.entry}';`,
  'react (index)': (c) =>
    `import { ${c.className} } from '@und-ui/react'; export { ${c.className} };`,
  'react (subpath)': (c) =>
    `import { ${c.className} } from '@und-ui/react/${short(c.tagName)}'; export { ${c.className} };`,
  'vue (index)': (c) => `import { ${c.className} } from '@und-ui/vue'; export { ${c.className} };`,
  'vue (subpath)': (c) =>
    `import { ${c.className} } from '@und-ui/vue/${short(c.tagName)}'; export { ${c.className} };`,
  'angular (index)': (c) =>
    `import { ${c.className} } from '@und-ui/angular'; export { ${c.className} };`,
  'angular (subpath)': (c) =>
    `import { ${c.className} } from '@und-ui/angular/${short(c.tagName)}'; export { ${c.className} };`,
  // Svelte and Solid ship types only; the element comes from its core entry.
  svelte: (c) => `import '@und-ui/svelte'; import '${c.entry}';`,
  solid: (c) => `import '@und-ui/solid'; import '${c.entry}';`,
};

describe('one-component imports tree-shake', () => {
  it('finds the components in the manifest', () => {
    expect(allTags).toContain('und-button');
    expect(allTags.length).toBeGreaterThan(10);
  });

  // Budget for one button through any framework wrapper (minified + gzip,
  // framework excluded, first-use imports not counted): the core entry
  // (runtime + button, ~11.4 kB after the wave 5 button parity) plus a small
  // wrapper, measured at most 12.50 kB (Angular) + 3%. A wrapper index that
  // pulled every element would be ~60 kB.
  const BUTTON_BUDGET = 12_900;

  /** consumer name -> component tag -> bundle, built once for all tests below. */
  let outputs: Map<string, Output>;
  const output = (consumer: string, tag: string): Output => {
    const found = outputs.get(`${consumer.replace(/\W+/g, '_')}__${tag}`);
    if (!found) throw new Error(`no bundle for ${consumer} / ${tag}`);
    return found;
  };

  beforeAll(async () => {
    const entries: Record<string, string> = {};
    for (const [name, consumer] of Object.entries(consumers)) {
      // Every component through the core entry and each wrapper index; the
      // other ways (subpaths, svelte, solid) for und-button.
      const all = name === 'core entry' || name.endsWith('(index)');
      for (const c of components) {
        if (all || c.tagName === 'und-button') {
          entries[`${name.replace(/\W+/g, '_')}__${c.tagName}`] = consumer(c);
        }
      }
    }
    outputs = await bundleAll(entries);
  }, 300_000);

  for (const name of Object.keys(consumers)) {
    it(`${name}: und-button alone is in the bundle, within budget`, () => {
      const { text, gzip } = output(name, 'und-button');
      expect(tagsIn(text)).toEqual(['und-button']);
      expect(gzip).toBeLessThan(BUTTON_BUDGET);
    });
  }

  // Every component: a wrapper brings exactly the elements its core entry
  // defines (und-menu brings its items, und-drawer brings und-dialog), and
  // costs at most a little more than that entry.
  for (const framework of ['react', 'vue', 'angular'] as const) {
    it(`${framework}: every wrapper brings only its own element(s)`, () => {
      const failures: string[] = [];
      for (const c of components) {
        const core = output('core entry', c.tagName);
        const wrapped = output(`${framework} (index)`, c.tagName);
        const expected = tagsIn(core.text);
        const actual = tagsIn(wrapped.text);
        if (!expected.includes(c.tagName)) {
          failures.push(`${c.tagName}: the core entry does not define it`);
        }
        if (actual.join() !== expected.join()) {
          failures.push(`${c.tagName}: expected ${expected.join(', ')}; got ${actual.join(', ')}`);
        }
        // Wrappers grow with each input/output; the widest form fields (text-field,
        // number-input) sit just over 1.5 kB after wave 3, so allow 1.6 kB.
        if (wrapped.gzip > core.gzip + 1_600) {
          failures.push(`${c.tagName}: the wrapper adds ${wrapped.gzip - core.gzip} B gzip`);
        }
      }
      expect(failures).toEqual([]);
    }, 60_000);
  }
});

describe('optional packages (charts, richtext) load only through their subpaths', () => {
  /** consumer key -> bundle */
  let outputs: Map<string, Output>;
  const key = (...parts: string[]) => parts.join('__').replace(/\W+/g, '_');
  const frameworks = ['react', 'vue', 'angular'] as const;

  beforeAll(async () => {
    const entries: Record<string, string> = {};
    for (const { entry, components: list } of extras) {
      for (const c of list) {
        entries[key('core', c.tagName)] = `import '${c.entry}';`;
        for (const fw of frameworks)
          entries[key(fw, c.tagName)] =
            `import { ${c.className} } from '@und-ui/${fw}/${entry}'; export { ${c.className} };`;
        // Svelte and Solid ship types only: the entry adds nothing at runtime.
        for (const fw of ['svelte', 'solid'])
          entries[key(fw, c.tagName)] = `import '@und-ui/${fw}/${entry}'; import '${c.entry}';`;
      }
    }
    // The main wrapper entries never pull an optional package.
    for (const fw of [...frameworks, 'svelte', 'solid'])
      entries[key('main', fw)] = `export * from '@und-ui/${fw}';`;
    outputs = await bundleAll(entries);
  }, 300_000);

  const get = (k: string): Output => {
    const found = outputs.get(k);
    if (!found) throw new Error(`no bundle for ${k}`);
    return found;
  };

  it('finds the optional components', () => {
    expect(extraComponents.map((c) => c.tagName)).toEqual(['und-chart', 'und-rich-text-editor']);
  });

  for (const c of extraComponents)
    it(`${c.tagName}: every framework subpath brings only its element, within budget`, () => {
      const core = get(key('core', c.tagName));
      expect(tagsIn(core.text)).toEqual([c.tagName]);
      for (const fw of [...frameworks, 'svelte', 'solid']) {
        const wrapped = get(key(fw, c.tagName));
        expect(tagsIn(wrapped.text), fw).toEqual([c.tagName]);
        expect(wrapped.gzip, fw).toBeLessThan(core.gzip + 1_600);
      }
    });

  it('the main framework entries contain no optional element', () => {
    for (const fw of [...frameworks, 'svelte', 'solid']) {
      const tags = tagsIn(get(key('main', fw)).text);
      for (const c of extraComponents) expect(tags, fw).not.toContain(c.tagName);
    }
  });
});

describe('autoloader', () => {
  const dist = join(packages, 'core/dist');
  const source = readFileSync(join(dist, 'autoloader.js'), 'utf8');

  it('maps every element to a static import of an existing entry module', () => {
    const map = new Map(
      [...source.matchAll(/'(und-[a-z0-9-]+)': \(\) => import\('\.\/([a-z0-9-]+\.js)'\)/g)].map(
        (m) => [m[1] ?? '', m[2] ?? ''],
      ),
    );
    expect([...map.keys()].sort()).toEqual(components.map((c) => c.tagName).sort());
    for (const [, file] of map) {
      expect(existsSync(join(dist, file)), file).toBe(true);
      expect(existsSync(join(dist, 'cdn', file)), `cdn/${file}`).toBe(true);
    }
    // CSP: only string-literal dynamic imports, no eval or Function.
    const imports = [...source.matchAll(/import\(([^)]*)\)/g)].map((m) => m[1]);
    expect(imports.every((arg) => /^'\.\/[a-z0-9-]+\.js'$/.test(arg ?? ''))).toBe(true);
    expect(source).not.toMatch(/\beval\(|new Function/);
  });

  it('every element entry is marked as having side effects', () => {
    // Otherwise a bundler drops `import '@und-ui/core/<name>.js'` and the
    // element is never defined (wrappers that import its class still work).
    const pkg = JSON.parse(readFileSync(join(packages, 'core/package.json'), 'utf8')) as {
      sideEffects: string[];
    };
    const files = [...source.matchAll(/import\('\.\/([a-z0-9-]+\.js)'\)/g)].map((m) => m[1]);
    const missing = files.filter((file) => !pkg.sideEffects.includes(`./dist/${file}`));
    expect(missing).toEqual([]);
  });

  it('the CDN build has no bare imports (works from any static host)', () => {
    const cdn = join(dist, 'cdn');
    const files = [
      ...readdirSync(cdn).filter((f) => f.endsWith('.js')),
      ...readdirSync(join(cdn, 'chunks')).map((f) => `chunks/${f}`),
    ];
    for (const file of files) {
      const text = readFileSync(join(cdn, file), 'utf8');
      // Minified esbuild output: `from"./x.js"`, `import"./x.js"`, `import("./x.js")`.
      // The keyword must not be part of a longer name or string such as
      // `attribute:"collapse-from"`, so no identifier char, `-` or `.` right before it.
      const specifiers = [...text.matchAll(/(?<![\w$.-])(?:from|import\(?)"([^"\n]{0,200})"/g)].map(
        (m) => m[1] ?? '',
      );
      for (const specifier of specifiers) expect(specifier, file).toMatch(/^\.\.?\//);
      // A dynamic import must take a string literal, so the check above sees it.
      expect(text.match(/(?<![\w$.-])import\((?!")/g) ?? [], file).toEqual([]);
    }
  }, 60_000);
});

describe('CSS per component', () => {
  const css = join(packages, 'css');
  // dist/ is minified; the attribution comment line may come first.
  const layers = '@layer und.tokens,und.base,und.components,und.utilities;';
  const notice = /^\/\*[^\n]*\*\/\n/;

  it('every component has a standalone entry that declares the layer order first', () => {
    const names = readdirSync(join(css, 'src/components')).filter((f) => f.endsWith('.css'));
    expect(names.length).toBeGreaterThan(10);
    for (const name of names) {
      const text = readFileSync(join(css, 'dist', name), 'utf8').replace(notice, '');
      expect(text.startsWith(layers), name).toBe(true);
      const source = readFileSync(join(css, 'src/components', name), 'utf8');
      expect(text).toContain(minifyCss(source).trim());
    }
    expect(readFileSync(join(css, 'dist/base.css'), 'utf8')).toContain(layers);
  });

  it('tokens ship a shared base plus one file per theme', () => {
    const themes = join(packages, 'tokens/dist/css/themes');
    expect(existsSync(join(packages, 'tokens/dist/css/base.css'))).toBe(true);
    expect(readdirSync(themes).filter((f) => f.endsWith('.css')).length).toBeGreaterThanOrEqual(6);
  });
});
