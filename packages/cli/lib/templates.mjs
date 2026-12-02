// @ts-check
/**
 * Page templates: `<slug>.html` plus an optional `<slug>.css`. They are read
 * from the first source that exists:
 *
 *   1. `--from <dir>` or the UND_UI_TEMPLATES environment variable
 *   2. the UND UI repository (apps/site/src/content/templates), found by
 *      walking up from the current folder or from this package
 *   3. the copy shipped in this package (dist/data/templates)
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { UndCliError, usageError } from './errors.mjs';

const REPO_TEMPLATES = join('apps', 'site', 'src', 'content', 'templates');
const SHIPPED = fileURLToPath(new URL('../dist/data/templates', import.meta.url));
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * @typedef {object} TemplateSource
 * @property {'flag' | 'env' | 'repo' | 'package'} kind
 * @property {string} dir
 */

/**
 * @param {string} start
 * @returns {string | undefined}
 */
function findRepoTemplates(start) {
  let dir = resolve(start);
  for (;;) {
    const candidate = join(dir, REPO_TEMPLATES);
    if (existsSync(candidate) && existsSync(join(dir, 'pnpm-workspace.yaml'))) return candidate;
    const parent = dirname(dir);
    if (parent === dir) return undefined;
    dir = parent;
  }
}

/**
 * @param {{ cwd: string, from?: string, env?: Record<string, string | undefined> }} o
 * @returns {TemplateSource | undefined}
 */
export function templateSource(o) {
  if (o.from) {
    const dir = resolve(o.cwd, o.from);
    if (!existsSync(dir)) throw new UndCliError('templates-missing', `No folder at ${dir}.`);
    return { kind: 'flag', dir };
  }
  const env = o.env?.UND_UI_TEMPLATES;
  if (env && existsSync(env)) return { kind: 'env', dir: resolve(env) };
  const repo =
    findRepoTemplates(o.cwd) ?? findRepoTemplates(fileURLToPath(new URL('..', import.meta.url)));
  if (repo) return { kind: 'repo', dir: repo };
  if (existsSync(SHIPPED)) return { kind: 'package', dir: SHIPPED };
  return undefined;
}

/**
 * @param {string} s
 */
function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Reads a template's title, description and the elements it uses.
 * @param {string} html
 * @param {string} slug
 */
export function describeTemplate(html, slug) {
  const meta =
    /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i.exec(html)?.[1] ??
    // The first comment line that is not the licence header.
    [...html.matchAll(/<!--([\s\S]*?)-->/g)]
      .flatMap((m) => String(m[1]).split('\n'))
      .map((l) => l.trim())
      .find((l) => l && !/^\W*Visual design ported/i.test(l));
  const title =
    /<title>([^<]*)<\/title>/i.exec(html)?.[1] ??
    /<h1[^>]*>([^<]*)</i.exec(html)?.[1] ??
    slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
  const tags = [
    ...new Set([...html.matchAll(/<(und-[a-z0-9-]+)/g)].map((m) => /** @type {string} */ (m[1]))),
  ].sort();
  const category = /<meta\s+name=["']und:category["']\s+content=["']([^"']*)["']/i.exec(html)?.[1];
  return {
    title: decodeEntities(title),
    description: meta ? decodeEntities(meta) : '',
    category,
    components: tags,
  };
}

/**
 * @typedef {object} TemplateInfo
 * @property {string} slug
 * @property {string} title
 * @property {string} description
 * @property {string | undefined} category
 * @property {string[]} components   <und-*> tags used
 * @property {string[]} files        file names in the source folder
 */

/**
 * @param {TemplateSource} source
 * @returns {TemplateInfo[]}
 */
export function listTemplates(source) {
  /** @type {TemplateInfo[]} */
  const out = [];
  for (const file of readdirSync(source.dir).sort()) {
    if (!file.endsWith('.html')) continue;
    const slug = file.slice(0, -'.html'.length);
    if (!SLUG.test(slug)) continue;
    const full = join(source.dir, file);
    if (!statSync(full).isFile()) continue;
    const html = readFileSync(full, 'utf8');
    const files = [file];
    if (existsSync(join(source.dir, `${slug}.css`))) files.push(`${slug}.css`);
    out.push({ slug, ...describeTemplate(html, slug), files });
  }
  return out;
}

/**
 * @param {TemplateSource} source
 * @param {string} slug
 * @returns {TemplateInfo}
 */
export function getTemplate(source, slug) {
  if (!SLUG.test(slug))
    throw usageError(`"${slug}" is not a template name (lower-case words joined by "-").`);
  const all = listTemplates(source);
  const found = all.find((t) => t.slug === slug);
  if (found) return found;
  const close = all
    .filter((t) => t.slug.includes(slug) || slug.includes(t.slug))
    .map((t) => t.slug);
  throw new UndCliError('unknown-template', `No template is called "${slug}".`, {
    hint: close.length
      ? `Did you mean: ${close.slice(0, 5).join(', ')}?`
      : 'Run `und template list`.',
    details: { slug, suggestions: close.slice(0, 5) },
  });
}

/**
 * Copies a template's files into `targetDir`. Never writes outside it and
 * never overwrites without `force`.
 * @param {TemplateSource} source
 * @param {TemplateInfo} template
 * @param {string} targetDir
 * @param {{ force?: boolean, dryRun?: boolean }} [o]
 * @returns {string[]} written paths
 */
export function copyTemplate(source, template, targetDir, o = {}) {
  const target = resolve(targetDir);
  const planned = template.files.map((f) => {
    const dest = resolve(target, f);
    if (relative(target, dest).startsWith('..') || relative(target, dest).includes(`..${sep}`)) {
      throw new UndCliError('unsafe-path', `Refusing to write outside ${target}.`);
    }
    return { from: join(source.dir, f), to: dest };
  });
  const clash = planned.filter((p) => existsSync(p.to));
  if (clash.length && !o.force) {
    throw new UndCliError('file-exists', `${clash.map((c) => c.to).join(', ')} already exists.`, {
      hint: 'Pass --force to overwrite, or give another folder.',
    });
  }
  if (!o.dryRun) {
    mkdirSync(target, { recursive: true });
    for (const p of planned) copyFileSync(p.from, p.to);
  }
  return planned.map((p) => p.to);
}
