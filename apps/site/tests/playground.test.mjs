// Playground sanitiser tests. Uses a tiny fake tree plus a minimal HTML reader, so no DOM is needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isUnsafeUrl, isBlockedAttribute, isForeignAction, sanitizeTree } from '../src/js/playground-sanitize.js';

// --- minimal HTML -> tree (enough for the cases below: tags, attributes, text) ---
function parse(src) {
  const root = node(1, 'root');
  let cur = root;
  const re = /<(\/?)([a-zA-Z][\w:-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(src))) {
    if (m[5] !== undefined) { append(cur, { nodeType: 3, nodeName: '#text', data: m[5] }); continue; }
    if (m[1]) { if (cur.parentNode) cur = cur.parentNode; continue; }
    const el = node(1, m[2]);
    for (const a of m[3].matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      el.attributes.push({ name: a[1], value: a[2] ?? a[3] ?? a[4] ?? '' });
    }
    append(cur, el);
    if (!m[4] && !/^(img|br|input|hr)$/i.test(m[2])) cur = el;
  }
  return root;
}
function node(nodeType, name) {
  return {
    nodeType, nodeName: name, localName: name.toLowerCase(), attributes: [], childNodes: [], parentNode: null,
    removeAttribute(n) { this.attributes = this.attributes.filter((a) => a.name !== n); },
    removeChild(c) { this.childNodes = this.childNodes.filter((x) => x !== c); },
  };
}
function append(parent, child) { child.parentNode = parent; parent.childNodes.push(child); }
function serialize(n) {
  if (n.nodeType === 3) return n.data;
  const attrs = n.attributes.map((a) => ` ${a.name}="${a.value}"`).join('');
  const inner = n.childNodes.map(serialize).join('');
  return n.localName === 'root' ? inner : `<${n.localName}${attrs}>${inner}</${n.localName}>`;
}
const clean = (src) => { const t = parse(src); const removed = sanitizeTree(t); return { out: serialize(t), removed }; };

test('isUnsafeUrl blocks script schemes, with tricks', () => {
  for (const u of ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', ' \tjava\nscript:alert(1)', 'data:text/html,<b>x</b>', 'vbscript:msgbox(1)', '\u0001javascript:1']) {
    assert.equal(isUnsafeUrl(u), true, u);
  }
  for (const u of ['https://example.com', '/path', '#top', 'mailto:a@b.co', '?q=javascript:x']) assert.equal(isUnsafeUrl(u), false, u);
});

test('isBlockedAttribute', () => {
  assert.equal(isBlockedAttribute('onclick', 'x'), true);
  assert.equal(isBlockedAttribute('OnError', 'x'), true);
  assert.equal(isBlockedAttribute('href', 'javascript:alert(1)'), true);
  assert.equal(isBlockedAttribute('xlink:href', 'data:image/svg+xml,x'), true);
  assert.equal(isBlockedAttribute('formaction', 'https://evil.example/'), true);
  assert.equal(isBlockedAttribute('action', '#'), false);
  assert.equal(isBlockedAttribute('srcdoc', '<p>'), true);
  assert.equal(isBlockedAttribute('href', 'https://example.com'), false);
  assert.equal(isBlockedAttribute('variant', 'solid'), false);
  assert.equal(isBlockedAttribute('href', 'https://x.example/s.svg#a', 'use'), true);
  assert.equal(isForeignAction(''), false);
  assert.equal(isForeignAction('/save'), true);
});

test('script elements are removed with their content', () => {
  const { out, removed } = clean('<p>hi</p><script>document.title="pwned"</script>');
  assert.equal(out, '<p>hi</p>');
  assert.equal(removed, 1);
});

test('img onerror is stripped, the img stays', () => {
  const { out } = clean('<img src=x onerror=alert(1)>');
  assert.ok(!/onerror/i.test(out));
  assert.match(out, /<img src="x">/);
});

test('javascript: links lose the href', () => {
  const { out } = clean('<a href="javascript:alert(1)">go</a>');
  assert.equal(out, '<a>go</a>');
});

test('iframe, object, embed, link, meta, base, style are removed', () => {
  for (const tag of ['iframe', 'object', 'embed', 'link', 'meta', 'base', 'style', 'frame']) {
    const { out } = clean(`<div><${tag} src="https://evil.example"></${tag}>ok</div>`);
    assert.equal(out, '<div>ok</div>', tag);
  }
});

test('svg script and animate are removed', () => {
  const { out } = clean('<svg><script>alert(1)</script><circle r="4"></circle><animate attributeName="href" to="javascript:alert(1)"></animate></svg>');
  assert.equal(out, '<svg><circle r="4"></circle></svg>');
});

test('und elements lose handlers but keep their attributes', () => {
  const { out } = clean('<und-button variant="solid" onclick="alert(1)" ONMOUSEOVER="x">Go</und-button>');
  assert.equal(out, '<und-button variant="solid">Go</und-button>');
});

test('normal und markup survives untouched', () => {
  const src = '<und-stack gap="3"><und-button variant="solid">Save</und-button><und-link href="https://example.com">Docs</und-link><form action="#"><und-text-field label="Name" required></und-text-field></form></und-stack>';
  const { out, removed } = clean(src);
  assert.equal(removed, 0);
  assert.equal(out.replace(/ required=""/g, ' required=""'), src.replace(' required>', ' required="">'));
});

test('form actions to other origins are removed', () => {
  const { out } = clean('<form action="https://evil.example/steal"><button formaction="https://evil.example/x">Go</button></form>');
  assert.ok(!/action/i.test(out));
});
