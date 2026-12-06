import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { run } from '../lib/cli.mjs';

const FIXTURE_TEMPLATES = fileURLToPath(new URL('./fixtures/templates', import.meta.url));
const BIN = fileURLToPath(new URL('../bin/und.mjs', import.meta.url));

/** @param {Record<string, string>} [files] */
function project(files = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'und-cli-'));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  return dir;
}

/**
 * Runs the CLI in-process and captures its output.
 * @param {string[]} argv
 * @param {{ cwd?: string, env?: Record<string, string | undefined> }} [o]
 */
async function und(argv, o = {}) {
  let stdout = '';
  let stderr = '';
  const code = await run(argv, {
    cwd: o.cwd ?? project(),
    env: o.env ?? {},
    io: { stdout: (s) => (stdout += s), stderr: (s) => (stderr += s) },
  });
  /** @returns {any} */
  const json = () => JSON.parse(stdout);
  return { code, stdout, stderr, json };
}

describe('und (global)', () => {
  it('prints the version and help', async () => {
    const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
    expect((await und(['--version'])).stdout.trim()).toBe(pkg.version);
    const help = await und([]);
    expect(help.code).toBe(0);
    expect(help.stdout).toContain('und init');
    expect((await und(['docs', '--help'])).stdout).toContain('und docs [component]');
  });

  it('rejects an unknown command with exit 2 and a JSON error', async () => {
    const r = await und(['frobnicate', '--json']);
    expect(r.code).toBe(2);
    expect(r.json()).toMatchObject({ ok: false, error: { code: 'unknown-command' } });
  });

  it('runs as a binary', () => {
    const r = spawnSync(process.execPath, [BIN, 'list', 'button', '--json'], { encoding: 'utf8' });
    expect(r.status).toBe(0);
    expect(JSON.parse(r.stdout).components.some((c) => c.tag === 'und-button')).toBe(true);
  });
});

describe('und docs / list', () => {
  it('prints a component API offline', async () => {
    const r = await und(['docs', 'Button']);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain('# Button (`<und-button>`)');
    expect(r.stdout).toContain('### Attributes');
    expect(r.stdout).toContain('| variant |');
    expect(r.stdout).toContain('Enter: Activate');
  });

  it('uses the imports of the project stack', async () => {
    const cwd = project({ 'package.json': '{"dependencies":{"vue":"3"}}' });
    const r = await und(['docs', 'dialog', '--json'], { cwd });
    expect(r.json()).toMatchObject({
      ok: true,
      framework: 'vue',
      imports: ["import { UndDialog } from '@und-ui/vue/dialog';"],
      component: { tag: 'und-dialog' },
    });
  });

  it('prints the overview without a name', async () => {
    expect((await und(['docs'])).stdout).toContain('# UND UI');
  });

  it('suggests names for a typo', async () => {
    const r = await und(['docs', 'buton', '--json']);
    expect(r.code).toBe(1);
    expect(r.json().error).toMatchObject({
      code: 'unknown-component',
      details: { suggestions: ['button'] },
    });
  });

  it('lists and filters', async () => {
    const all = (await und(['list', '--json'])).json();
    expect(all.count).toBeGreaterThanOrEqual(118);
    const some = (await und(['list', 'menu', '--json'])).json();
    expect(some.components.map((c) => c.tag)).toContain('und-menu-item');
    expect((await und(['list', 'zzzz'])).code).toBe(1);
  });
});

describe('und add', () => {
  it('prints wrapper imports for a React project and lists missing packages', async () => {
    const cwd = project({
      'package.json': '{"dependencies":{"react":"19"}}',
      'pnpm-lock.yaml': '',
    });
    const r = (await und(['add', 'tab', 'button', '--json'], { cwd })).json();
    expect(r.imports).toEqual([
      "import { UndButton } from '@und-ui/react/button';",
      "import { UndTab } from '@und-ui/react/tab';",
      "import { UndTabPanel } from '@und-ui/react/tab-panel';",
      "import { UndTabs } from '@und-ui/react/tabs';",
    ]);
    expect(r.install).toBe('pnpm add @und-ui/react @und-ui/css @und-ui/tokens');
    expect(r.missingPackages).toHaveLength(3);
  });

  it('prints CDN head lines (and CSS-only links with --no-js) for plain HTML', async () => {
    const r = (await und(['add', 'dialog', '--framework', 'html', '--no-js', '--json'])).json();
    expect(r.imports).toEqual([]);
    expect(r.head.join('\n')).toContain('/dist/dialog.css');
    expect(r.head.join('\n')).not.toContain('autoloader');
    const js = (await und(['add', 'dialog', '--framework', 'php', '--json'])).json();
    expect(js.head.join('\n')).toContain('/dist/cdn/autoloader.js');
  });

  it('needs a name', async () => {
    expect((await und(['add'])).code).toBe(2);
  });
});

describe('und init', () => {
  it('writes the Vite setup, the AGENTS.md block, and is idempotent', async () => {
    const cwd = project({
      'package.json': '{"devDependencies":{"vite":"7","typescript":"6"}}',
      'src/main.ts': '',
      'AGENTS.md': '# Project rules\n\nUse tabs.\n',
    });
    const r = await und(['init', '--components', 'tabs,button', '--theme', 'kesar', '--json'], {
      cwd,
    });
    expect(r.code).toBe(0);
    const data = r.json();
    expect(data.framework).toBe('vite');
    expect(data.files).toEqual([
      { path: 'src/und-ui.css', action: 'create' },
      { path: 'src/und-ui.ts', action: 'create' },
      { path: 'AGENTS.md', action: 'update' },
    ]);
    const css = readFileSync(join(cwd, 'src/und-ui.css'), 'utf8');
    expect(css).toContain("@import '@und-ui/tokens/css/themes/kesar.css';");
    expect(css).not.toMatch(/tokens\/css';/);
    const ts = readFileSync(join(cwd, 'src/und-ui.ts'), 'utf8');
    expect(ts).toContain("import '@und-ui/core/tabs.js';");
    expect(ts).toContain("import '@und-ui/core/button.js';");
    expect(ts).not.toContain('all.js');
    const agents = readFileSync(join(cwd, 'AGENTS.md'), 'utf8');
    expect(agents.startsWith('# Project rules')).toBe(true);
    expect(agents).toContain('und docs <component>');

    const again = (await und(['init', '--json'], { cwd })).json();
    expect(again.files.find((f) => f.path === 'src/und-ui.css').action).toBe('keep');
    expect(readFileSync(join(cwd, 'AGENTS.md'), 'utf8').match(/UND-UI:START/g)).toHaveLength(1);
  });

  it('writes a CDN head partial for PHP and nothing with --dry-run', async () => {
    const cwd = project({ 'composer.json': '{}' });
    const dry = (await und(['init', '--dry-run', '--json'], { cwd })).json();
    expect(dry.files.map((f) => f.path)).toEqual(['und-ui-head.php', 'AGENTS.md']);
    expect(existsSync(join(cwd, 'und-ui-head.php'))).toBe(false);
    await und(['init', '--no-agents'], { cwd });
    expect(readFileSync(join(cwd, 'und-ui-head.php'), 'utf8')).toContain('autoloader.js');
    expect(existsSync(join(cwd, 'AGENTS.md'))).toBe(false);
  });

  it('rejects an unknown theme or framework', async () => {
    expect((await und(['init', '--theme', 'nope', '--dry-run'])).code).toBe(2);
    expect((await und(['init', '--framework', 'cobol', '--dry-run'])).code).toBe(2);
  });
});

describe('und template', () => {
  const from = ['--from', FIXTURE_TEMPLATES];

  it('lists templates with their elements', async () => {
    const r = (await und(['template', 'list', ...from, '--json'])).json();
    expect(r.templates.map((t) => t.slug)).toEqual(['blank', 'sign-in']);
    expect(r.templates[1]).toMatchObject({
      title: 'Sign in',
      category: 'auth',
      files: ['sign-in.html', 'sign-in.css'],
    });
    expect(r.templates[1].components).toContain('und-text-field');
  });

  it('reads the folder from UND_UI_TEMPLATES', async () => {
    const r = (
      await und(['template', 'list', '--json'], { env: { UND_UI_TEMPLATES: FIXTURE_TEMPLATES } })
    ).json();
    expect(r.source.kind).toBe('env');
  });

  it('copies a template and prints the imports it needs', async () => {
    const cwd = project({ 'package.json': '{"devDependencies":{"vite":"7"}}' });
    const r = (
      await und(['template', 'add', 'sign-in', 'pages', ...from, '--json'], { cwd })
    ).json();
    expect(existsSync(join(cwd, 'pages/sign-in.html'))).toBe(true);
    expect(existsSync(join(cwd, 'pages/sign-in.css'))).toBe(true);
    expect(r.imports).toContain("import '@und-ui/core/tabs.js';");
    expect(r.imports).toContain("import '@und-ui/core/text-field.js';");
    const clash = await und(['template', 'add', 'sign-in', 'pages', ...from, '--json'], { cwd });
    expect(clash.json().error.code).toBe('file-exists');
    expect(
      (await und(['template', 'add', 'sign-in', 'pages', ...from, '--force'], { cwd })).code,
    ).toBe(0);
  });

  it('ships the page templates with their metadata, behaviour and icons', async () => {
    const r = (await und(['template', 'list', '--json'])).json();
    expect(r.source.kind).toBe('package');
    expect(r.templates.length).toBeGreaterThanOrEqual(50);
    expect(r.templates.some((t) => t.slug.startsWith('_'))).toBe(false);
    const login = r.templates.find((t) => t.slug === 'login-card');
    expect(login).toMatchObject({ title: 'Login card', category: 'Auth' });
    expect(login.files).toEqual(
      expect.arrayContaining(['login-card.html', 'login-card.css', 'login-card.js', '_icons.js']),
    );
    expect(login.needs).toBeUndefined();
    const dash = r.templates.find((t) => t.slug === 'dashboard');
    expect(dash.needs).toEqual(['charts']);
    expect(dash.components).toContain('und-chart');
    const cwd = project({ 'package.json': '{}' });
    await und(['template', 'add', 'login-card', 'pages', '--json'], { cwd });
    const added = (await und(['template', 'add', 'dashboard', 'dash', '--json'], { cwd })).json();
    expect(added.needs).toEqual(['charts']);
    expect((await und(['template', 'add', 'dashboard', 'dash2'], { cwd })).stdout).toContain(
      '@und-ui/charts/chart.js',
    );
    expect(existsSync(join(cwd, 'pages/login-card.js'))).toBe(true);
    expect(existsSync(join(cwd, 'pages/_icons.js'))).toBe(true);
  });

  it('refuses unsafe or unknown names', async () => {
    expect((await und(['template', 'add', '../../etc', ...from])).code).toBe(2);
    const r = await und(['template', 'show', 'sign', ...from, '--json']);
    expect(r.json().error).toMatchObject({
      code: 'unknown-template',
      details: { suggestions: ['sign-in'] },
    });
  });
});

describe('und theme', () => {
  it('lists the built-in themes', async () => {
    const r = (await und(['theme', 'list', '--json'])).json();
    expect(r.themes.map((t) => t.name)).toEqual(
      expect.arrayContaining(['ujala', 'kesar', 'sutra']),
    );
  });

  it('creates a theme stylesheet', async () => {
    const cwd = project();
    const r = await und(
      [
        'theme',
        'create',
        'forest',
        '--accent',
        '#2f6f5e',
        '--neutral',
        'sage',
        '--radius',
        '1.5',
        '--json',
      ],
      { cwd },
    );
    expect(r.code).toBe(0);
    const data = r.json();
    expect(data.file).toBe('und-theme-forest.css');
    const css = readFileSync(join(cwd, 'und-theme-forest.css'), 'utf8');
    expect(css).toContain('[data-und-theme="forest"]');
    if (data.engine === 'tokens-generate') {
      expect(css).toMatch(/--und-accent-solid: #[0-9a-f]{6};/);
    } else {
      expect(css).toMatch(/--und-scale-accent-9: #[0-9a-f]{6};/);
      expect(css).toContain('--und-scale-neutral-1: var(--und-color-sage-1);');
      expect(css).toContain('--und-radius-factor: 1.5;');
    }
  });

  it('validates its input', async () => {
    expect((await und(['theme', 'create', 'kesar', '--accent', '#ff0000'])).code).toBe(2);
    expect((await und(['theme', 'create', 'x', '--accent', 'red'])).code).toBe(2);
    expect((await und(['theme', 'create', 'Bad Name', '--accent', '#ff0000'])).code).toBe(2);
    expect(
      (await und(['theme', 'create', 'x', '--accent', '#ff0000', '--neutral', 'plaid'])).code,
    ).toBe(2);
  });
});

describe('und doctor', () => {
  it('reports missing packages and unknown tags', async () => {
    const cwd = project({
      'package.json': '{"dependencies":{"react":"19"}}',
      'src/App.tsx': "import '@und-ui/core/all.js';\nexport const A = () => <und-buton />;",
    });
    const r = await und(['doctor', '--json'], { cwd });
    expect(r.code).toBe(1);
    const ids = Object.fromEntries(r.json().checks.map((c) => [c.id, c.status]));
    expect(ids).toMatchObject({
      packages: 'fail',
      'unknown-tags': 'fail',
      'all-js': 'warn',
      agents: 'warn',
    });
  });

  it('passes a pinned CDN page', async () => {
    const cwd = project({
      'index.html':
        '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@0.2.0/dist/css/base.css">' +
        '<script type="module" src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/autoloader.js"></script>' +
        '<und-button>Hi</und-button>',
      'AGENTS.md': '<!-- UND-UI:START -->\n<!-- UND-UI:END -->',
    });
    const r = await und(['doctor', '--json'], { cwd });
    expect(r.code).toBe(0);
    expect(r.json().checks.every((c) => c.status === 'ok')).toBe(true);
  });
});
