// @ts-check
/**
 * Shared planning for `und init` and `und add`: which packages to install,
 * which lines to import, and the files `und init` writes.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { DEFAULT_THEME, requireComponent, withFamily } from './catalog.mjs';
import { UndCliError, usageError } from './errors.mjs';
import {
  FRAMEWORKS,
  FRAMEWORK_IDS,
  cdnHead,
  componentImports,
  frameworkFromName,
  frameworkNotes,
  installCommand,
  styleSpecifiers,
} from './frameworks.mjs';

/**
 * @typedef {import('./frameworks.mjs').FrameworkId} FrameworkId
 * @typedef {import('./frameworks.mjs').Detection} Detection
 * @typedef {import('./catalog.mjs').Catalog} Catalog
 */

/**
 * `--framework` overrides detection.
 * @param {Detection} detection
 * @param {string | undefined} flag
 * @returns {FrameworkId}
 */
export function pickFramework(detection, flag) {
  if (!flag) return detection.framework;
  const id = frameworkFromName(flag);
  if (!id)
    throw usageError(`Unknown framework "${flag}". Use one of: ${FRAMEWORK_IDS.join(', ')}.`);
  return id;
}

/**
 * Resolves names to catalog records, expanded to whole families, without
 * duplicates.
 * @param {Catalog} catalog
 * @param {string[]} names
 * @returns {any[]}
 */
export function resolveComponents(catalog, names) {
  /** @type {Map<string, any>} */
  const out = new Map();
  for (const name of names) {
    for (const c of withFamily(catalog, requireComponent(catalog, name))) out.set(c.tag, c);
  }
  return [...out.values()].sort((a, b) => a.tag.localeCompare(b.tag));
}

/**
 * @param {Catalog} catalog
 * @param {string | undefined} theme
 */
export function checkTheme(catalog, theme) {
  if (!theme) return;
  if (!catalog.themes.some((t) => t.name === theme)) {
    throw usageError(
      `Unknown theme "${theme}". Built-in themes: ${catalog.themes.map((t) => t.name).join(', ')}.`,
      'For your own theme, run `und theme create <name> --accent <#hex>` first.',
    );
  }
}

/**
 * The snippet for a stack: install command, styles and imports.
 * @param {{ catalog: Catalog, framework: FrameworkId, detection: Detection, components: any[], theme?: string, noJs?: boolean }} o
 */
export function snippetFor(o) {
  const fw = FRAMEWORKS[o.framework];
  const missing = fw.packages.filter((p) => !Object.hasOwn(o.detection.undPackages, p));
  const install = fw.packages.length
    ? installCommand(o.detection.packageManager, fw.packages)
    : undefined;
  const isCdn = fw.imports === 'cdn';
  return {
    framework: fw.id,
    label: fw.label,
    packages: fw.packages,
    missingPackages: missing,
    install: install?.join(' '),
    head: isCdn
      ? cdnHead({
          version: o.catalog.version,
          ...(o.theme ? { theme: o.theme } : {}),
          defaultTheme: DEFAULT_THEME,
          cssFiles: o.components.map((c) => c.cssFile).filter(Boolean),
          noJs: Boolean(o.noJs),
        })
      : undefined,
    styles: isCdn ? undefined : styleSpecifiers(o.theme, DEFAULT_THEME),
    imports: componentImports(o.framework, o.components),
    notes: frameworkNotes(
      o.framework,
      o.components.map((c) => c.className),
    ),
    themeAttribute:
      o.theme && o.theme !== DEFAULT_THEME ? `data-und-theme="${o.theme}"` : undefined,
  };
}

/** Markers of the block `und init` keeps up to date in AGENTS.md. */
export const AGENTS_START = '<!-- UND-UI:START -->';
export const AGENTS_END = '<!-- UND-UI:END -->';

/**
 * The project block for AGENTS.md: how an agent should use UND UI here.
 * @param {{ label: string, framework: FrameworkId, theme?: string, setupFiles: string[] }} o
 * @returns {string}
 */
export function agentsBlock(o) {
  const fw = FRAMEWORKS[o.framework];
  const how =
    fw.imports === 'cdn'
      ? 'Pages load UND UI from the CDN; the autoloader registers only the <und-*> elements a page uses, so just write the tags.'
      : fw.imports === 'core'
        ? "Register each element you use once with `import '@und-ui/core/<name>.js'` (`und add <name>` prints the line)."
        : `Import each component from its own subpath, for example \`import { UndButton } from '${fw.wrapper}/button'\` (\`und add <name>\` prints the lines).`;
  return [
    AGENTS_START,
    '## UI: UND UI',
    '',
    `This project uses UND UI (${fw.label}). The \`und\` command (package @und-ui/cli) answers questions about it offline.`,
    '',
    '- Before using a component, read its API: `und docs <component>` (attributes, events, slots, keyboard, ARIA). `und list` lists them all.',
    '- Start new pages from a template: `und template list`, then `und template add <slug> <folder>`; keep its layout and replace the content.',
    `- ${how}`,
    '- Never import `@und-ui/core/all.js` or every theme in app code: load only what the page uses.',
    '- Style with the `--und-*` tokens (`--und-bg-surface`, `--und-fg-muted`, `--und-space-4`, `--und-shape-card`), never raw hex or px for colours, radii or spacing.',
    `- Theme: ${o.theme ? `\`data-und-theme="${o.theme}"\`` : 'the default (Ujala)'} on <html>; \`und theme list\` and \`und theme create\` for others.`,
    '- Keep pages accessible (WCAG 2.2 AA): every control needs a visible label or `label`, and icon-only buttons need `label`.',
    '- Check the setup with `und doctor`.',
    ...(o.setupFiles.length
      ? ['', `Setup files: ${o.setupFiles.map((f) => `\`${f}\``).join(', ')}.`]
      : []),
    AGENTS_END,
  ].join('\n');
}

/**
 * Inserts or replaces the managed block in a Markdown file's text.
 * @param {string | undefined} existing
 * @param {string} block
 * @returns {string}
 */
export function upsertBlock(existing, block) {
  if (!existing) return `# Agent instructions\n\n${block}\n`;
  const start = existing.indexOf(AGENTS_START);
  const end = existing.indexOf(AGENTS_END);
  if (start !== -1 && end > start) {
    return existing.slice(0, start) + block + existing.slice(end + AGENTS_END.length);
  }
  return `${existing.trimEnd()}\n\n${block}\n`;
}

/**
 * @typedef {{ path: string, content: string, action?: 'create' | 'overwrite' | 'update' | 'keep' }} PlannedFile
 */

/**
 * Writes planned files. Existing files are kept unless `force`, except
 * managed-block updates, which are always safe.
 * @param {string} cwd
 * @param {PlannedFile[]} files
 * @param {{ force?: boolean, dryRun?: boolean }} o
 * @returns {PlannedFile[]}
 */
export function writeFiles(cwd, files, o) {
  return files.map((f) => {
    const abs = join(cwd, f.path);
    let action = f.action;
    if (!action) action = existsSync(abs) ? (o.force ? 'overwrite' : 'keep') : 'create';
    if (!o.dryRun && action !== 'keep') {
      mkdirSync(dirname(abs), { recursive: true });
      writeFileSync(abs, f.content);
    }
    return { ...f, path: relative(cwd, abs).replace(/\\/g, '/'), action };
  });
}

/**
 * @param {string} cwd
 * @param {string} path
 */
export function readIfExists(cwd, path) {
  const abs = join(cwd, path);
  return existsSync(abs) ? readFileSync(abs, 'utf8') : undefined;
}

const MANAGERS = new Set(['npm', 'pnpm', 'yarn', 'bun', 'deno']);
const VERBS = new Set(['add', 'install']);
const SAFE_ARG = /^[@a-z0-9/._-]+$/;
const SAFE_PACKAGE = /^(npm:)?@und-ui\/[a-z0-9._-]+$/;

/**
 * Checks an install command before anything is spawned: a known package
 * manager, a known verb and only `@und-ui/*` package names made of safe
 * characters. Nothing else ever reaches a shell.
 * @param {string[]} argv
 * @returns {string[]} the same argv
 */
export function assertSafeInstall(argv) {
  const [cmd, verb, ...pkgs] = argv;
  if (!cmd || !MANAGERS.has(cmd))
    throw usageError(`Refusing to run unknown package manager "${cmd}".`);
  if (!verb || !VERBS.has(verb)) throw usageError(`Refusing to run unknown command "${verb}".`);
  if (!pkgs.length) throw usageError('Refusing to run an install with no packages.');
  for (const p of pkgs) {
    if (!SAFE_ARG.test(p.replace(/^npm:/, '')) || !SAFE_PACKAGE.test(p)) {
      throw usageError(`Refusing to install unsafe package name "${p}".`);
    }
  }
  return argv;
}

/**
 * Runs the package manager. The command is validated first (see
 * `assertSafeInstall`); the shell is only used on Windows, where npm is
 * npm.cmd, and only for arguments that cannot contain shell metacharacters.
 * @param {string} cwd
 * @param {string[]} argv
 */
export function runInstall(cwd, argv) {
  const [cmd, ...rest] = assertSafeInstall(argv);
  const result = spawnSync(/** @type {string} */ (cmd), rest, {
    cwd,
    // The package manager's output goes to stderr so `--json` stdout stays clean.
    stdio: ['ignore', 2, 2],
    shell: process.platform === 'win32',
  });
  if (result.status !== 0) {
    throw new UndCliError(
      'install-failed',
      `\`${argv.join(' ')}\` failed (exit ${result.status ?? 'signal'}).`,
    );
  }
}
