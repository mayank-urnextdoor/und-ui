// codeBlock(code, lang, { title }) -> SafeHtml. Escapes first; the highlighter only ever
// wraps already-escaped slices in <span class="tok-*">, so raw input never reaches the output.
import { html, raw, escape } from '../../lib/html.mjs';

const JS_KW = 'import|export|from|default|const|let|var|function|return|if|else|for|while|of|in|new|class|extends|async|await|true|false|null|undefined|typeof|this|type|interface|as|void|throw|try|catch';
// Patterns are String.raw so regex escapes (\s, \b, \d) reach the RegExp intact.
const C_COM = String.raw`//[^\n]*|/\*[\s\S]*?\*/`;
const LANGS = {
  js: { com: C_COM, kw: JS_KW },
  ts: { com: C_COM, kw: JS_KW },
  sh: { com: String.raw`(?:^|(?<=\s))#[^\n]*`, kw: 'npm|pnpm|yarn|bun|npx|flutter|deno|add|install|pub|cd|git|curl|node', str: true },
  json: { com: '(?!)', kw: 'true|false|null' },
  dart: { com: C_COM, kw: 'import|class|extends|const|final|var|return|void|new|true|false|null|static|late|required|super|this|override|Widget|String|int|bool|double' },
  swift: { com: C_COM, kw: 'import|struct|class|enum|func|var|let|return|some|true|false|nil|self|if|else|guard|in|init|static|private|public|View' },
  kotlin: { com: C_COM, kw: 'import|class|object|fun|val|var|return|true|false|null|if|else|when|for|in|override|private|public|data|package|implementation|Composable' },
  css: { com: String.raw`/\*[\s\S]*?\*/`, kw: '@[a-z-]+', css: true },
};
LANGS.javascript = LANGS.js; LANGS.typescript = LANGS.ts; LANGS.bash = LANGS.sh; LANGS.shell = LANGS.sh;
LANGS.jsx = LANGS.js; LANGS.tsx = LANGS.ts; LANGS.kt = LANGS.kotlin;

const wrap = (cls, s) => `<span class="tok-${cls}">${escape(s)}</span>`;

function hlTag(tag) {
  // tag is one full "<name attr=...>" string
  const m = /^(<\/?)([^\s>/]+)([\s\S]*?)(\/?>)$/.exec(tag);
  if (!m) return escape(tag);
  const [, open, name, rest, close] = m;
  let out = escape(open) + wrap('tag', name);
  let last = 0;
  const re = /([^\s=]+)(\s*=\s*)?("[^"]*"|'[^']*'|[^\s"'>]+)?/g;
  let a;
  while ((a = re.exec(rest))) {
    if (!a[0]) { re.lastIndex++; continue; }
    out += escape(rest.slice(last, a.index));
    out += wrap('attr', a[1]);
    if (a[2]) out += escape(a[2]);
    if (a[3]) out += wrap('str', a[3]);
    last = a.index + a[0].length;
  }
  return out + escape(rest.slice(last)) + escape(close);
}

function hlHtml(code) {
  const re = /<!--[\s\S]*?-->|<\/?[A-Za-z][^\s<>/]*(?:"[^"]*"|'[^']*'|[^<>"'])*>/g;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    out += escape(code.slice(last, m.index));
    out += m[0].startsWith('<!--') ? wrap('com', m[0]) : hlTag(m[0]);
    last = m.index + m[0].length;
  }
  return out + escape(code.slice(last));
}

const cache = new Map();
function scanner(lang) {
  if (cache.has(lang)) return cache.get(lang);
  const d = LANGS[lang];
  const parts = [
    ['com', d.com],
    ['str', String.raw`"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|` + '`' + String.raw`(?:\\.|[^\\` + '`' + String.raw`])*` + '`'],
    ['num', String.raw`\b\d+(?:\.\d+)?(?:[a-z%]{1,3})?\b|#[0-9a-fA-F]{3,8}\b`],
  ];
  if (d.css) parts.push(['attr', String.raw`--?[a-zA-Z][\w-]*(?=\s*:)`]);
  parts.push(['kw', d.css ? d.kw : String.raw`\b(?:${d.kw})\b`]);
  const re = new RegExp(parts.map(([, p]) => `(${p})`).join('|'), 'gm');
  const r = { re, names: parts.map(([n]) => n) };
  cache.set(lang, r);
  return r;
}

function hlGeneric(code, lang) {
  const { re, names } = scanner(lang);
  re.lastIndex = 0;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    if (!m[0]) { re.lastIndex++; continue; }
    const i = m.findIndex((v, k) => k > 0 && v !== undefined);
    out += escape(code.slice(last, m.index)) + wrap(names[i - 1], m[0]);
    last = m.index + m[0].length;
  }
  return out + escape(code.slice(last));
}

export function highlight(code, lang) {
  const l = String(lang || '').toLowerCase();
  try {
    if (code.length > 20000) return escape(code);
    if (l === 'html' || l === 'xml' || l === 'svg' || l === 'vue' || l === 'svelte') return hlHtml(code);
    if (LANGS[l]) return hlGeneric(code, l);
  } catch {
    // a pattern failed: fall back to plain escaped text
  }
  return escape(code);
}

export function codeBlock(code, lang = 'html', { title } = {}) {
  const src = String(code).replace(/\n$/, '');
  const l = String(lang || 'text').replace(/[^a-z0-9+-]/gi, '').toLowerCase() || 'text';
  return html`<div class="code">${title ? html`<div class="code__title">${title}</div>` : ''}<div class="code__bar"><span class="code__lang">${l}</span><button class="code__copy" type="button" data-copy>Copy</button></div><pre><code class="language-${l}">${raw(highlight(src, l))}</code></pre></div>`;
}
