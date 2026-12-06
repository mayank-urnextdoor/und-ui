// @ts-check
/**
 * Page templates: `<slug>.html` plus an optional `<slug>.css` (scoped under `.tpl-<slug>`) and
 * `<slug>.js`. The first line of the HTML is `<!-- template: {"title","category","description"} -->`,
 * plus an optional `"needs":["charts"]` naming the extra packages the page imports (`charts` is
 * `@und-ui/charts`, which provides `<und-chart>`).
 * Files starting with "_" are shared helpers (`_icons.js` draws the Lucide icons the templates
 * name). They are read from the first source that exists:
 *
 *   1. `--from <dir>` or the UND_UI_TEMPLATES environment variable
 *   2. the templates shipped in this package (packages/cli/templates in the repository)
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { UndCliError, usageError } from './errors.mjs';

const SHIPPED = fileURLToPath(new URL('../templates', import.meta.url));
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * @typedef {object} TemplateSource
 * @property {'flag' | 'env' | 'package'} kind
 * @property {string} dir
 */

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
 * @param {string} html
 * @returns {string[]}
 */
function tagsOf(html) {
  return [
    ...new Set([...html.matchAll(/<(und-[a-z0-9-]+)/g)].map((m) => /** @type {string} */ (m[1]))),
  ].sort();
}

const KNOWN_NEEDS = ['charts'];

/**
 * @param {unknown} v
 * @returns {string[] | undefined}
 */
function needsOf(v) {
  if (!Array.isArray(v)) return undefined;
  const out = v.filter((x) => typeof x === 'string' && KNOWN_NEEDS.includes(x));
  return out.length ? out : undefined;
}

/**
 * Reads a template's title, description and the elements it uses.
 * @param {string} html
 * @param {string} slug
 */
export function describeTemplate(html, slug) {
  const head = /^<!--\s*template:\s*(\{.*?\})\s*-->/.exec(html);
  if (head) {
    try {
      const m = JSON.parse(String(head[1]));
      if (typeof m.title === 'string' && typeof m.description === 'string') {
        return {
          title: m.title.trim(),
          description: m.description.trim(),
          category: typeof m.category === 'string' ? m.category.trim() : undefined,
          components: tagsOf(html),
          needs: needsOf(m.needs),
        };
      }
    } catch {
      // fall through to the older heuristics
    }
  }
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
  const tags = tagsOf(html);
  const category = /<meta\s+name=["']und:category["']\s+content=["']([^"']*)["']/i.exec(html)?.[1];
  return {
    title: decodeEntities(title),
    description: meta ? decodeEntities(meta) : '',
    category,
    components: tags,
    needs: undefined,
  };
}

/**
 * @typedef {object} TemplateInfo
 * @property {string} slug
 * @property {string} title
 * @property {string} description
 * @property {string | undefined} category
 * @property {string[]} components   <und-*> tags used
 * @property {string[] | undefined} needs   extra packages the page imports (`charts`), when any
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
    for (const ext of ['css', 'js'])
      if (existsSync(join(source.dir, `${slug}.${ext}`))) files.push(`${slug}.${ext}`);
    // Templates that name icons need the shared icon table next to them.
    if (/<und-icon[^>]*\sname=/.test(html) && existsSync(join(source.dir, '_icons.js')))
      files.push('_icons.js');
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
