// Playground sanitiser. Pure predicates plus a tree walker that only needs a minimal node
// interface (nodeType, localName/nodeName, attributes, childNodes, parentNode), so it works on
// the browser DOM and on a fake tree in tests. Defence in depth: the preview frame is also a
// sandboxed iframe without allow-same-origin, so even a miss cannot read the site.

// Elements that are removed with everything inside them.
export const BLOCKED_TAGS = new Set([
  'script', 'iframe', 'frame', 'frameset', 'object', 'embed', 'applet', 'portal',
  'link', 'meta', 'base', 'style', 'template', 'noscript', 'foreignobject',
  // SVG animation elements can retarget href to a script URL.
  'animate', 'set', 'animatemotion', 'animatetransform', 'handler', 'listener',
]);

// Attributes that carry a URL.
export const URL_ATTRS = new Set(['href', 'src', 'action', 'formaction', 'xlink:href', 'poster', 'background', 'data', 'srcset', 'cite', 'ping']);

// Attributes removed regardless of value.
const ALWAYS_REMOVED = new Set(['srcdoc', 'is']);

// True when a URL value would run code or smuggle a document: javascript:, data:, vbscript:.
// ASCII control characters and whitespace are ignored the way browsers ignore them in a scheme.
export function isUnsafeUrl(value) {
  const v = String(value ?? '')
    // eslint-disable-next-line no-control-regex -- stripping control characters is the point
    .replace(/[\x00-\x20\x7f-\x9f]+/g, '')
    .split(String.fromCharCode(0x2028)).join('')
    .split(String.fromCharCode(0x2029)).join('')
    .toLowerCase();
  return /^(?:javascript|data|vbscript):/.test(v);
}

// Form submission targets: only same-document ("#...") or empty are kept.
export function isForeignAction(value) {
  const v = String(value ?? '').trim();
  return !(v === '' || v.startsWith('#'));
}

// Decide whether an attribute must go. `tag` is the lowercase local name of its element.
export function isBlockedAttribute(name, value, tag = '') {
  const n = String(name).toLowerCase();
  if (n.startsWith('on')) return true;
  if (ALWAYS_REMOVED.has(n)) return true;
  if (n === 'action' || n === 'formaction') return isForeignAction(value) || isUnsafeUrl(value);
  if (URL_ATTRS.has(n)) {
    if (n === 'srcset') return String(value).split(',').some((part) => isUnsafeUrl(part));
    if (isUnsafeUrl(value)) return true;
    // <use> may only reference a fragment of the same document.
    if (tag === 'use' && (n === 'href' || n === 'xlink:href')) return !String(value).trim().startsWith('#');
  }
  return false;
}

const ELEMENT = 1;
const TEXT = 3;

// Sanitise `root` in place (its children; the root itself is kept). Returns the number of
// things removed, which the playground shows as a short notice.
export function sanitizeTree(root) {
  let removed = 0;
  const walk = (node) => {
    for (const child of Array.from(node.childNodes || [])) {
      if (child.nodeType === TEXT) continue;
      if (child.nodeType !== ELEMENT) {
        child.parentNode.removeChild(child); // comments, processing instructions
        continue;
      }
      const tag = String(child.localName || child.nodeName || '').toLowerCase();
      if (BLOCKED_TAGS.has(tag)) {
        child.parentNode.removeChild(child);
        removed++;
        continue;
      }
      for (const attr of Array.from(child.attributes || [])) {
        if (isBlockedAttribute(attr.name, attr.value, tag)) {
          child.removeAttribute(attr.name);
          removed++;
        }
      }
      walk(child);
    }
  };
  walk(root);
  return removed;
}
