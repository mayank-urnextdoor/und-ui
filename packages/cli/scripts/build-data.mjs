#!/usr/bin/env node
// @ts-check
/**
 * Builds the offline data the CLI ships with, so `und docs`, `und list` and
 * `und add` work without the network and without the repository:
 *
 *   dist/data/components.json  every element: API from custom-elements.json,
 *                              contract (keyboard, ARIA, platforms) from
 *                              specs/components/*.yaml, import paths, CSS twin
 *   dist/data/templates/       page templates copied from
 *                              apps/site/src/content/templates (when present)
 *   dist/llms-full.txt         llms.txt plus the API of every component
 *
 *   node scripts/build-data.mjs
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import { componentMarkdown } from '../lib/format.mjs';

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = resolve(pkgDir, '../..');
const require = createRequire(join(pkgDir, 'package.json'));

const dist = join(pkgDir, 'dist');
const dataDir = join(dist, 'data');

/** @param {string} path */
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

/** @param {unknown} text */
const clean = (text) =>
  typeof text === 'string' ? text.replace(/\s*\n\s*/g, ' ').trim() : undefined;

/** @param {string | undefined} value */
const unquote = (value) =>
  value === undefined ? undefined : value.replace(/^'(.*)'$/, '$1').replace(/^"(.*)"$/, '$1');

function readSpecs() {
  const dir = join(repoRoot, 'specs/components');
  /** @type {Map<string, any>} */
  const byTag = new Map();
  for (const file of readdirSync(dir)
    .filter((f) => f.endsWith('.yaml'))
    .sort()) {
    const spec = parseYaml(readFileSync(join(dir, file), 'utf8'));
    if (spec?.tag) byTag.set(spec.tag, spec);
  }
  return byTag;
}

function readCssTwins() {
  const dir = join(repoRoot, 'packages/css/src/components');
  if (!existsSync(dir)) return new Set();
  return new Set(
    readdirSync(dir)
      .filter((f) => f.endsWith('.css'))
      .map((f) => f.replace(/\.css$/, '')),
  );
}

function readThemes() {
  const dir = join(repoRoot, 'packages/tokens/tokens/themes');
  if (!existsSync(dir)) return [];
  return (
    readdirSync(dir)
      .filter((f) => f.endsWith('.tokens.json'))
      .sort()
      .map((f) => {
        const json = readJson(join(dir, f));
        const meta = json.$extensions?.['com.urnextdoor.und']?.theme ?? {};
        return {
          name: meta.name ?? f.replace('.tokens.json', ''),
          label: meta.label ?? f,
          description: clean(json.$description) ?? '',
          modes: meta.modes ?? ['light', 'dark'],
          default: meta.name === 'ujala' || undefined,
        };
      })
      // The default theme first, then A to Z.
      .sort(
        (a, b) =>
          Number(Boolean(b.default)) - Number(Boolean(a.default)) || a.name.localeCompare(b.name),
      )
  );
}

/**
 * @param {any} spec
 * @returns {Record<string, string>}
 */
function platformMappings(spec) {
  /** @type {Record<string, string>} */
  const out = {};
  for (const [platform, value] of Object.entries(spec?.platforms ?? {})) {
    const v = /** @type {any} */ (value);
    const text = v?.mapping ?? v?.element ?? v?.notes;
    if (typeof text === 'string') out[platform] = clean(text) ?? '';
  }
  return out;
}

function build() {
  const manifest = readJson(require.resolve('@und-ui/core/custom-elements.json'));
  const corePkg = readJson(require.resolve('@und-ui/core/package.json'));
  const specs = readSpecs();
  const cssTwins = readCssTwins();

  /** @type {any[]} */
  const components = [];
  for (const mod of manifest.modules ?? []) {
    const decls = (mod.declarations ?? []).filter(
      (/** @type {any} */ d) => d.customElement && d.tagName,
    );
    const tags = decls.map((/** @type {any} */ d) => d.tagName);
    // The parent of a family is the tag that has its own spec (und-tabs for
    // und-tab and und-tab-panel); single-element modules are their own parent.
    const parent =
      tags.length > 1 ? tags.find((/** @type {string} */ t) => specs.has(t)) : undefined;
    for (const d of decls) {
      const tag = /** @type {string} */ (d.tagName);
      const id = tag.replace(/^und-/, '');
      const spec = specs.get(tag);
      const publicFields = new Map(
        (d.members ?? [])
          .filter(
            (/** @type {any} */ m) => m.kind === 'field' && m.privacy === 'public' && !m.static,
          )
          .map((/** @type {any} */ m) => [m.name, m]),
      );
      const attributes = (d.attributes ?? []).map((/** @type {any} */ a) => ({
        name: a.name,
        property: a.fieldName,
        type: a.type?.text ?? 'string',
        default: unquote(a.default),
        description: clean(a.description) ?? '',
        reflects: publicFields.get(a.fieldName)?.reflects === true || undefined,
      }));
      const attrFields = new Set(attributes.map((/** @type {any} */ a) => a.property));
      const properties = [...publicFields.values()]
        .filter((m) => !attrFields.has(m.name) && !m.readonly)
        .map((m) => ({
          name: m.name,
          type: m.type?.text ?? 'unknown',
          description: clean(m.description) ?? '',
        }));
      const specEvents = new Map((spec?.events ?? []).map((/** @type {any} */ e) => [e.name, e]));
      const events = (d.events ?? []).map((/** @type {any} */ e) => ({
        name: e.name,
        description: clean(e.description) ?? clean(specEvents.get(e.name)?.description) ?? '',
        detail: specEvents.get(e.name)?.detail,
        cancelable: specEvents.get(e.name)?.cancelable === true || undefined,
      }));
      const methods = (d.members ?? [])
        .filter(
          (/** @type {any} */ m) =>
            m.kind === 'method' &&
            m.privacy !== 'private' &&
            m.privacy !== 'protected' &&
            !m.static &&
            !m.name.startsWith('_'),
        )
        .map((/** @type {any} */ m) => ({ name: m.name, description: clean(m.description) ?? '' }));

      components.push({
        id,
        tag,
        className: d.name,
        name: spec?.name ?? d.name.replace(/^Und/, '').replace(/([a-z])([A-Z])/g, '$1 $2'),
        summary:
          clean(spec?.summary) ?? clean(d.summary) ?? clean(d.description)?.split('. ')[0] ?? '',
        description: clean(d.description) ?? '',
        entry: id,
        parent: parent && parent !== tag ? parent : undefined,
        family: tags.length > 1 ? tags.filter((/** @type {string} */ t) => t !== tag) : undefined,
        cssFile: cssTwins.has(id) ? `${id}.css` : undefined,
        cssClass: spec?.platforms?.web?.cssClass ?? spec?.platforms?.css?.cssClass,
        attributes,
        properties,
        events,
        methods,
        slots: (d.slots ?? []).map((/** @type {any} */ s) => ({
          name: s.name || '(default)',
          description: clean(s.description) ?? '',
        })),
        parts: (d.cssParts ?? []).map((/** @type {any} */ p) => ({
          name: p.name,
          description: clean(p.description) ?? '',
        })),
        cssProperties: (d.cssProperties ?? []).map((/** @type {any} */ p) => ({
          name: p.name,
          description: clean(p.description) ?? '',
          default: p.default,
        })),
        states: spec?.states,
        keyboard: (spec?.a11y?.keyboard ?? []).map((/** @type {any} */ k) => ({
          key: String(k.key),
          action: clean(k.action) ?? '',
        })),
        a11y: spec?.a11y
          ? {
              role: spec.a11y.role,
              name: clean(spec.a11y.name),
              notes: (spec.a11y.notes ?? []).map(clean),
            }
          : undefined,
        apg: spec?.apg,
        status: spec?.status,
        platforms: spec ? platformMappings(spec) : undefined,
      });
    }
  }
  components.sort((a, b) => a.tag.localeCompare(b.tag));

  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dataDir, { recursive: true });

  const catalog = {
    $comment: 'Generated by @und-ui/cli scripts/build-data.mjs. Do not edit.',
    version: corePkg.version,
    themes: readThemes(),
    components,
  };
  writeFileSync(join(dataDir, 'components.json'), `${JSON.stringify(catalog)}\n`);

  // Page templates (built by the site team). Shipped so `und template` works
  // outside the repository too.
  const templatesSrc = join(repoRoot, 'apps/site/src/content/templates');
  let templateCount = 0;
  if (existsSync(templatesSrc)) {
    const files = readdirSync(templatesSrc).filter((f) => /^[a-z0-9-]+\.(html|css)$/.test(f));
    mkdirSync(join(dataDir, 'templates'), { recursive: true });
    for (const f of files) cpSync(join(templatesSrc, f), join(dataDir, 'templates', f));
    templateCount = files.filter((f) => f.endsWith('.html')).length;
  }

  const llms = readFileSync(join(pkgDir, 'llms.txt'), 'utf8');
  const full = [
    llms.trimEnd(),
    '',
    '# Component reference',
    '',
    `Generated from @und-ui/core ${corePkg.version} custom-elements.json and specs/components.`,
    '',
    ...components.map((c) => componentMarkdown(c, { version: corePkg.version })),
  ].join('\n');
  writeFileSync(join(dist, 'llms-full.txt'), `${full.trimEnd()}\n`);

  console.log(
    `@und-ui/cli data: ${components.length} elements, ${catalog.themes.length} themes, ${templateCount} templates`,
  );
}

build();
