// @ts-check
/**
 * The offline component catalog (dist/data/components.json, built from
 * custom-elements.json and specs/components/*.yaml) and name lookup.
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { UndCliError } from './errors.mjs';

export const PACKAGE_ROOT = fileURLToPath(new URL('..', import.meta.url));
const CATALOG_URL = new URL('../dist/data/components.json', import.meta.url);

/**
 * @typedef {object} Catalog
 * @property {string} version
 * @property {Array<{ name: string, label: string, description: string, modes: string[] }>} themes
 * @property {any[]} components
 */

/** @type {Catalog | undefined} */
let cached;

/**
 * @param {string} [path]  override (tests)
 * @returns {Catalog}
 */
export function loadCatalog(path) {
  if (cached && !path) return cached;
  const file = path ?? fileURLToPath(CATALOG_URL);
  if (!existsSync(file)) {
    throw new UndCliError(
      'catalog-missing',
      'The component catalog is missing from this copy of @und-ui/cli.',
      { hint: 'In the UND UI repository, run: pnpm --filter @und-ui/cli build' },
    );
  }
  const catalog = /** @type {Catalog} */ (JSON.parse(readFileSync(file, 'utf8')));
  if (!path) cached = catalog;
  return catalog;
}

/** The CLI's own version (the web packages share one version). */
export function cliVersion() {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  return /** @type {string} */ (pkg.version);
}

/** The default theme (no `data-und-theme`, in tokens/css/base.css). */
export const DEFAULT_THEME = 'ujala';

/**
 * Normalises a user-typed name: `Button`, `und-button`, `UndButton`,
 * `<und-text-field>`, `text field`, `TextField` all become the id.
 * @param {string} query
 * @returns {string}
 */
export function normaliseName(query) {
  return query
    .trim()
    .replace(/^<|\/?>$/g, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/^und-?/, '')
    .replace(/\.(js|css)$/, '');
}

/**
 * Levenshtein distance (small strings only).
 * @param {string} a
 * @param {string} b
 */
function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = /** @type {number} */ (row[j]);
      row[j] = Math.min(
        /** @type {number} */ (row[j]) + 1,
        /** @type {number} */ (row[j - 1]) + 1,
        /** @type {number} */ (prev) + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      prev = tmp;
    }
  }
  return /** @type {number} */ (row[b.length]);
}

/**
 * @param {Catalog} catalog
 * @param {string} query
 * @returns {any | undefined}
 */
export function findComponent(catalog, query) {
  const id = normaliseName(query);
  return catalog.components.find(
    (c) => c.id === id || c.className.toLowerCase() === query.toLowerCase(),
  );
}

/**
 * Up to five close names for a miss.
 * @param {Catalog} catalog
 * @param {string} query
 * @returns {string[]}
 */
export function suggest(catalog, query) {
  const id = normaliseName(query);
  return catalog.components
    .map((c) => {
      const contains = c.id.includes(id) || (id.length > 2 && id.includes(c.id));
      return { id: c.id, score: contains ? 0 : distance(id, c.id) };
    })
    .filter((s) => s.score <= Math.max(2, Math.floor(id.length / 3)))
    .sort((a, b) => a.score - b.score || a.id.localeCompare(b.id))
    .slice(0, 5)
    .map((s) => s.id);
}

/**
 * Resolves a component or throws `unknown-component` with suggestions.
 * @param {Catalog} catalog
 * @param {string} query
 */
export function requireComponent(catalog, query) {
  const found = findComponent(catalog, query);
  if (found) return found;
  const close = suggest(catalog, query);
  throw new UndCliError('unknown-component', `No UND UI component is called "${query}".`, {
    hint: close.length
      ? `Did you mean: ${close.join(', ')}? Run \`und list\` for all of them.`
      : 'Run `und list` for all components.',
    details: { query, suggestions: close },
  });
}

/**
 * The element plus its family (parent and siblings), so that `und add tab`
 * brings `und-tabs` and `und-tab-panel` too.
 * @param {Catalog} catalog
 * @param {any} component
 * @returns {any[]}
 */
export function withFamily(catalog, component) {
  const root = component.parent
    ? (catalog.components.find((c) => c.tag === component.parent) ?? component)
    : component;
  const tags = new Set([root.tag, ...(root.family ?? [])]);
  return catalog.components.filter((c) => tags.has(c.tag));
}
