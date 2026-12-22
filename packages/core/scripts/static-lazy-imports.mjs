// @ts-check
/**
 * Elements load some parts on first use with `import()` (the tabs and
 * breadcrumb menus, the highlighter, markdown's code blocks, the bottom
 * sheet, ...). all.js defines every element up front, so those parts are
 * already in it: bundled as dynamic imports they only split the file into
 * many small chunks (more requests, worse compression). For the all.js
 * builds (the CDN file and its size budget) they become static imports.
 *
 * The truly lazy modules stay dynamic: the browser fallbacks and the chat
 * composer's token editor, which all.js does not otherwise contain.
 */

/** Dynamic imports that stay dynamic in all.js. */
export const KEEP_LAZY =
  /(invoker-commands-fallback|positioner-floating|chat-composer-editor)\.js$/;

/** Our element modules: dist/<entry>.js and dist/components/**. */
export const ELEMENT_MODULE = /[\\/]dist[\\/](components[\\/][\w./\\-]+|[\w-]+)\.js$/;

/** dist/<entry>.js, as opposed to dist/components/**. */
const ENTRY_MODULE = /[\\/]dist[\\/][\w-]+\.js$/;

const DYNAMIC_IMPORT = /\bimport\(\s*(['"])(\.{1,2}\/[\w./-]+\.js)\1\s*\)/g;

/**
 * Rewrites `import('./x.js')` in the module at `path` as a hoisted static
 * import. Element entries (`./x.js` from an entry, `../../x.js` from a
 * component) only define elements and nothing reads their exports there, so
 * they become `import './x.js'` and `Promise.resolve()`; other modules keep
 * their namespace object.
 * @param {string} code
 * @param {string} path
 */
export function staticLazyImports(code, path) {
  const sibling = ENTRY_MODULE.test(path) ? /^\.\/[\w-]+\.js$/ : /^\.\.\/\.\.\/[\w-]+\.js$/;
  /** @type {string[]} */
  const hoisted = [];
  const out = code.replace(DYNAMIC_IMPORT, (match, _quote, specifier) => {
    if (KEEP_LAZY.test(specifier)) return match;
    if (sibling.test(specifier)) {
      hoisted.push(`import '${specifier}';`);
      return 'Promise.resolve()';
    }
    const name = `__undStatic${hoisted.length}`;
    hoisted.push(`import * as ${name} from '${specifier}';`);
    return `Promise.resolve(${name})`;
  });
  return hoisted.length > 0 ? `${hoisted.join('\n')}\n${out}` : out;
}
