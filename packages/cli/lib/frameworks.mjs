// @ts-check
/**
 * Framework and package-manager detection, and the install and import
 * snippets for each stack. Every snippet loads only what a page uses: one
 * module per element (or the CDN autoloader), the base tokens plus the one
 * theme in use, and `undefined.css` for the styles before elements upgrade.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** @typedef {'html' | 'php' | 'vite' | 'react' | 'next' | 'vue' | 'angular' | 'svelte' | 'solid'} FrameworkId */

/**
 * @typedef {object} Framework
 * @property {FrameworkId} id
 * @property {string} label
 * @property {string[]} packages      npm packages to install (empty: CDN)
 * @property {'cdn' | 'core' | 'wrapper'} imports
 * @property {string} [wrapper]       wrapper package for `imports: 'wrapper'`
 */

/** @type {Record<FrameworkId, Framework>} */
export const FRAMEWORKS = {
  html: { id: 'html', label: 'Plain HTML (CDN)', packages: [], imports: 'cdn' },
  php: {
    id: 'php',
    label: 'PHP or another server-rendered stack (CDN)',
    packages: [],
    imports: 'cdn',
  },
  vite: {
    id: 'vite',
    label: 'Vite or another bundler (no framework)',
    packages: ['@und-ui/core', '@und-ui/css', '@und-ui/tokens'],
    imports: 'core',
  },
  react: {
    id: 'react',
    label: 'React 19',
    packages: ['@und-ui/react', '@und-ui/css', '@und-ui/tokens'],
    imports: 'wrapper',
    wrapper: '@und-ui/react',
  },
  next: {
    id: 'next',
    label: 'Next.js (React 19)',
    packages: ['@und-ui/react', '@und-ui/css', '@und-ui/tokens'],
    imports: 'wrapper',
    wrapper: '@und-ui/react',
  },
  vue: {
    id: 'vue',
    label: 'Vue 3',
    packages: ['@und-ui/vue', '@und-ui/css', '@und-ui/tokens'],
    imports: 'wrapper',
    wrapper: '@und-ui/vue',
  },
  angular: {
    id: 'angular',
    label: 'Angular 21+',
    packages: ['@und-ui/angular', '@und-ui/css', '@und-ui/tokens'],
    imports: 'wrapper',
    wrapper: '@und-ui/angular',
  },
  svelte: {
    id: 'svelte',
    label: 'Svelte 5',
    packages: ['@und-ui/svelte', '@und-ui/core', '@und-ui/css', '@und-ui/tokens'],
    imports: 'core',
  },
  solid: {
    id: 'solid',
    label: 'Solid 2',
    packages: ['@und-ui/solid', '@und-ui/core', '@und-ui/css', '@und-ui/tokens'],
    imports: 'core',
  },
};

export const FRAMEWORK_IDS = /** @type {FrameworkId[]} */ (Object.keys(FRAMEWORKS));

/** Accepted spellings for `--framework`. */
const ALIASES = /** @type {Record<string, FrameworkId>} */ ({
  html: 'html',
  static: 'html',
  cdn: 'html',
  php: 'php',
  laravel: 'php',
  wordpress: 'php',
  django: 'php',
  rails: 'php',
  vite: 'vite',
  vanilla: 'vite',
  js: 'vite',
  react: 'react',
  next: 'next',
  nextjs: 'next',
  'next.js': 'next',
  vue: 'vue',
  nuxt: 'vue',
  angular: 'angular',
  svelte: 'svelte',
  sveltekit: 'svelte',
  solid: 'solid',
  'solid-js': 'solid',
});

/**
 * @param {string} name
 * @returns {FrameworkId | undefined}
 */
export function frameworkFromName(name) {
  return ALIASES[name.toLowerCase()];
}

/**
 * @param {string} path
 * @returns {any}
 */
function readJsonSafe(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return undefined;
  }
}

/**
 * @typedef {object} Detection
 * @property {FrameworkId} framework
 * @property {string[]} evidence
 * @property {'npm' | 'pnpm' | 'yarn' | 'bun' | 'deno' | undefined} packageManager
 * @property {boolean} hasPackageJson
 * @property {boolean} typescript
 * @property {Record<string, string>} undPackages  UND UI packages (name to range) listed in package.json
 * @property {string | undefined} srcDir  the source folder: src, or app or src/app for Next
 */

/**
 * Looks at package.json, lockfiles and a few marker files in `cwd`.
 * @param {string} cwd
 * @returns {Detection}
 */
export function detectProject(cwd) {
  const pkg = readJsonSafe(join(cwd, 'package.json'));
  /** @type {Record<string, string>} */
  const deps = { ...(pkg?.dependencies ?? {}), ...(pkg?.devDependencies ?? {}) };
  const has = (/** @type {string} */ name) => Object.hasOwn(deps, name);
  /** @type {string[]} */
  const evidence = [];

  /** @type {FrameworkId} */
  let framework;
  if (has('next')) {
    framework = 'next';
    evidence.push('package.json depends on next');
  } else if (has('@angular/core')) {
    framework = 'angular';
    evidence.push('package.json depends on @angular/core');
  } else if (has('nuxt') || has('vue')) {
    framework = 'vue';
    evidence.push(`package.json depends on ${has('nuxt') ? 'nuxt' : 'vue'}`);
  } else if (has('@sveltejs/kit') || has('svelte')) {
    framework = 'svelte';
    evidence.push(`package.json depends on ${has('@sveltejs/kit') ? '@sveltejs/kit' : 'svelte'}`);
  } else if (has('solid-js') || has('@solidjs/web')) {
    framework = 'solid';
    evidence.push(`package.json depends on ${has('solid-js') ? 'solid-js' : '@solidjs/web'}`);
  } else if (has('react')) {
    framework = 'react';
    evidence.push('package.json depends on react');
  } else if (has('vite')) {
    framework = 'vite';
    evidence.push('package.json depends on vite');
  } else if (existsSync(join(cwd, 'composer.json')) || hasPhpFiles(cwd)) {
    framework = 'php';
    evidence.push(
      existsSync(join(cwd, 'composer.json')) ? 'composer.json found' : '.php files found',
    );
  } else if (pkg) {
    framework = 'vite';
    evidence.push('package.json without a known framework: using the bundler setup');
  } else {
    framework = 'html';
    evidence.push(
      existsSync(join(cwd, 'index.html'))
        ? 'index.html and no package.json'
        : 'no package.json: using the CDN setup',
    );
  }

  /** @type {Record<string, string>} */
  const undPackages = {};
  for (const [name, range] of Object.entries(deps)) {
    if (name.startsWith('@und-ui/')) undPackages[name] = String(range);
  }

  let srcDir;
  if (framework === 'next' && existsSync(join(cwd, 'app'))) srcDir = 'app';
  else if (framework === 'next' && existsSync(join(cwd, 'src/app'))) srcDir = 'src/app';
  else if (existsSync(join(cwd, 'src'))) srcDir = 'src';

  return {
    framework,
    evidence,
    packageManager: detectPackageManager(cwd, pkg),
    hasPackageJson: Boolean(pkg),
    typescript: existsSync(join(cwd, 'tsconfig.json')) || has('typescript'),
    undPackages,
    srcDir,
  };
}

/** @param {string} cwd */
function hasPhpFiles(cwd) {
  for (const dir of [cwd, join(cwd, 'public')]) {
    try {
      if (readdirSync(dir).some((f) => f.endsWith('.php'))) return true;
    } catch {
      // no such folder
    }
  }
  return false;
}

/**
 * @param {string} cwd
 * @param {any} pkg
 * @returns {Detection['packageManager']}
 */
function detectPackageManager(cwd, pkg) {
  const field = typeof pkg?.packageManager === 'string' ? pkg.packageManager.split('@')[0] : '';
  if (field === 'pnpm' || field === 'yarn' || field === 'npm' || field === 'bun') return field;
  if (existsSync(join(cwd, 'pnpm-lock.yaml'))) return 'pnpm';
  if (existsSync(join(cwd, 'yarn.lock'))) return 'yarn';
  if (existsSync(join(cwd, 'bun.lock')) || existsSync(join(cwd, 'bun.lockb'))) return 'bun';
  if (existsSync(join(cwd, 'deno.json')) || existsSync(join(cwd, 'deno.jsonc'))) return 'deno';
  if (existsSync(join(cwd, 'package-lock.json')) || pkg) return 'npm';
  return undefined;
}

/**
 * The install command for a package manager.
 * @param {Detection['packageManager']} pm
 * @param {string[]} packages
 * @returns {string[]} argv, first item is the binary
 */
export function installCommand(pm, packages) {
  switch (pm) {
    case 'pnpm':
      return ['pnpm', 'add', ...packages];
    case 'yarn':
      return ['yarn', 'add', ...packages];
    case 'bun':
      return ['bun', 'add', ...packages];
    case 'deno':
      return ['deno', 'add', ...packages.map((p) => `npm:${p}`)];
    default:
      return ['npm', 'install', ...packages];
  }
}

const CDN = 'https://cdn.jsdelivr.net/npm';

/**
 * Style imports for a bundler stylesheet: base tokens (with the default
 * theme), the chosen theme when it is not the default, and the pre-upgrade
 * element styles.
 * @param {string | undefined} theme
 * @param {string} defaultTheme
 * @returns {string[]} module specifiers
 */
export function styleSpecifiers(theme, defaultTheme) {
  const out = ['@und-ui/tokens/css/base.css'];
  if (theme && theme !== defaultTheme) out.push(`@und-ui/tokens/css/themes/${theme}.css`);
  out.push('@und-ui/css/undefined.css');
  return out;
}

/**
 * The `<head>` lines for CDN stacks (plain HTML, PHP, Django, Rails).
 * @param {{ version: string, theme?: string, defaultTheme: string, cssFiles?: string[], noJs?: boolean }} o
 * @returns {string[]}
 */
export function cdnHead(o) {
  const lines = [
    `<link rel="stylesheet" href="${CDN}/@und-ui/tokens@${o.version}/dist/css/base.css" />`,
  ];
  if (o.theme && o.theme !== o.defaultTheme) {
    lines.push(
      `<link rel="stylesheet" href="${CDN}/@und-ui/tokens@${o.version}/dist/css/themes/${o.theme}.css" />`,
    );
  }
  if (o.noJs) {
    lines.push(`<link rel="stylesheet" href="${CDN}/@und-ui/css@${o.version}/dist/base.css" />`);
    for (const file of o.cssFiles ?? []) {
      lines.push(`<link rel="stylesheet" href="${CDN}/@und-ui/css@${o.version}/dist/${file}" />`);
    }
  } else {
    lines.push(
      `<link rel="stylesheet" href="${CDN}/@und-ui/css@${o.version}/dist/undefined.css" />`,
    );
    lines.push(
      `<script type="module" src="${CDN}/@und-ui/core@${o.version}/dist/cdn/autoloader.js"></script>`,
    );
  }
  return lines;
}

/**
 * @typedef {{ tag: string, className: string, entry: string, parent?: string, family?: string[], cssFile?: string }} ComponentRef
 */

/**
 * JavaScript import lines for a set of elements in a stack. Families (tabs,
 * tab, tab-panel) share one core entry; wrappers have one subpath per tag.
 * @param {FrameworkId} framework
 * @param {ComponentRef[]} components  already expanded to whole families
 * @returns {string[]}
 */
export function componentImports(framework, components) {
  const fw = FRAMEWORKS[framework];
  if (fw.imports === 'cdn') return [];
  if (fw.imports === 'core') {
    const entries = new Set();
    for (const c of components) {
      entries.add(c.parent ? c.parent.replace(/^und-/, '') : c.entry);
    }
    return [...entries].sort().map((e) => `import '@und-ui/core/${e}.js';`);
  }
  return components
    .slice()
    .sort((a, b) => a.tag.localeCompare(b.tag))
    .map((c) => `import { ${c.className} } from '${fw.wrapper}/${c.entry}';`);
}

/**
 * Short, stack-specific notes printed after the snippet.
 * @param {FrameworkId} framework
 * @param {string[]} classNames
 * @returns {string[]}
 */
export function frameworkNotes(framework, classNames) {
  switch (framework) {
    case 'html':
    case 'php':
      return [
        'The autoloader loads only the <und-*> elements a page uses, including ones added later.',
        'Without JavaScript, use the CSS classes on native elements (und docs <component> shows the class); add --no-js for the per-component CSS links.',
      ];
    case 'next':
      return [
        'Import the stylesheet once in app/layout (Next allows global CSS only there).',
        'The wrappers start with "use client", so you can use them from Server Components.',
      ];
    case 'react':
      return ['Import the stylesheet once in your entry (for example src/main.tsx).'];
    case 'vue':
      return [
        'Import the stylesheet once in src/main.ts. Or register every component with app.use(UndUi) from @und-ui/vue (loads all of them).',
      ];
    case 'angular':
      return [
        `Add ${classNames.length ? classNames.join(', ') : 'the components'} to your component's \`imports\` array.`,
        'Put the stylesheet in the "styles" array of angular.json (or @import it from src/styles.css).',
      ];
    case 'svelte':
      return [
        "Import '@und-ui/svelte' once (or add it to compilerOptions.types) for the element typings.",
      ];
    case 'solid':
      return ["Import '@und-ui/solid' once for the JSX typings of the <und-*> elements."];
    default:
      return ['Import the setup module once from your entry file.'];
  }
}
