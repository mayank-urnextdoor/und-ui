// Safe HTML templating. Every interpolated value is escaped unless wrapped in raw()
// or produced by html`` itself. Arrays are joined. null/undefined/false render nothing.
//
//   html`<a href="${url}">${label}</a>`      -> escaped
//   html`<div>${raw(trustedMarkup)}</div>`   -> inserted as is (only for our own markup)

const RAW = Symbol('raw');

export class SafeHtml {
  constructor(value) {
    this[RAW] = String(value);
  }
  toString() {
    return this[RAW];
  }
}

export const raw = (value) => new SafeHtml(value ?? '');

export function escape(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function render(value) {
  if (value === null || value === undefined || value === false) return '';
  if (value instanceof SafeHtml) return value.toString();
  if (Array.isArray(value)) return value.map(render).join('');
  return escape(value);
}

export function html(strings, ...values) {
  let out = strings[0];
  for (let i = 0; i < values.length; i++) out += render(values[i]) + strings[i + 1];
  return new SafeHtml(out);
}

// JSON for <script type="application/ld+json">: escapes "<" so "</script>" can't close it.
const LS = String.fromCharCode(0x2028);
const PS = String.fromCharCode(0x2029);
const LT = String.fromCharCode(92) + 'u003c'; // the JSON escape for '<'
export const jsonScript = (data) =>
  raw(JSON.stringify(data).replaceAll('<', LT).split(LS).join('').split(PS).join(''));

// Attribute-only class list helper: cls('a', cond && 'b') -> "a b"
export const cls = (...names) => names.filter(Boolean).join(' ');
