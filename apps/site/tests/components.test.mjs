// node --test tests/components.test.mjs  (run `node build.mjs` first; reads dist/)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const specDir = join(root, '.cache/und-ui/specs/components');
const demoDir = join(root, 'src/content/demos');
const cem = JSON.parse(readFileSync(join(root, '.cache/und-ui/custom-elements.json'), 'utf8'));

const specs = readdirSync(specDir).filter((f) => f.endsWith('.yaml')).map((f) => YAML.parse(readFileSync(join(specDir, f), 'utf8')));
const attrsByTag = new Map();
for (const m of cem.modules) for (const d of m.declarations || []) if (d.tagName) attrsByTag.set(d.tagName, new Set((d.attributes || []).map((a) => a.name)));

const GLOBAL = new Set(['slot', 'id', 'class', 'role', 'hidden', 'lang', 'dir', 'title', 'tabindex', 'command', 'commandfor', 'popover', 'popovertarget', 'popovertargetaction', 'inert', 'part', 'autofocus', 'draggable', 'translate', 'itemprop', 'for', 'name', 'value', 'type', 'disabled']);
const isGlobal = (a) => GLOBAL.has(a) || a.startsWith('aria-') || a.startsWith('data-');

function readDemos() {
  return readdirSync(demoDir).filter((f) => f.endsWith('.html')).map((f) => [f, readFileSync(join(demoDir, f), 'utf8')]);
}

test('every spec has a built page', () => {
  assert.ok(existsSync(join(dist, 'components.html')), 'run node build.mjs first');
  for (const s of specs) assert.ok(existsSync(join(dist, 'components', `${s.id}.html`)), `missing page for ${s.id}`);
});

test('every spec has a demo file', () => {
  for (const s of specs) assert.ok(existsSync(join(demoDir, `${s.id}.html`)), `missing demo for ${s.id}`);
});

test('every und-* tag in demos exists in the CEM', () => {
  for (const [f, src] of readDemos()) {
    for (const m of src.matchAll(/<(und-[a-z0-9-]+)/g)) assert.ok(attrsByTag.has(m[1]), `${f}: unknown element <${m[1]}>`);
  }
});

test('attributes on und-* elements in demos are known', () => {
  for (const [f, src] of readDemos()) {
    for (const m of src.matchAll(/<(und-[a-z0-9-]+)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>/g)) {
      const known = attrsByTag.get(m[1]);
      for (const a of m[2].matchAll(/\s([^\s=>/]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/g)) {
        const name = a[1].toLowerCase();
        assert.ok(isGlobal(name) || known?.has(name), `${f}: <${m[1]}> has unknown attribute "${name}"`);
      }
    }
  }
});

test('demos have no inline style, script or event handlers', () => {
  for (const [f, src] of readDemos()) {
    assert.ok(!/\sstyle\s*=/i.test(src), `${f}: inline style`);
    assert.ok(!/<script/i.test(src), `${f}: <script`);
    assert.ok(!/\son[a-z]+\s*=/i.test(src), `${f}: inline handler`);
  }
});

test('component pages: one H1, FAQ text present, no em dash, unique descriptions', () => {
  const descs = new Map();
  for (const s of specs) {
    const page = readFileSync(join(dist, 'components', `${s.id}.html`), 'utf8');
    assert.equal((page.match(/<h1[\s>]/g) || []).length, 1, `${s.id}: H1 count`);
    assert.ok(!page.includes('—'), `${s.id}: em dash`);
    assert.ok(/<h2[^>]*id="faq"/.test(page), `${s.id}: FAQ heading`);
    const faqQs = [...page.matchAll(/<div class="comp-faq">([\s\S]*?)<\/div>/g)][0]?.[1] || '';
    const qs = [...faqQs.matchAll(/<h3>([\s\S]*?)<\/h3>/g)];
    assert.ok(qs.length >= 3 && qs.length <= 4, `${s.id}: FAQ count ${qs.length}`);
    const ld = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('');
    if (ld.includes('FAQPage')) assert.ok(qs.every((q) => ld.includes(q[1].replace(/&#39;/g, "'").replace(/&amp;/g, '&').slice(0, 30))), `${s.id}: FAQ JSON-LD`);
    const d = /<meta name="description" content="([^"]*)"/.exec(page)?.[1]?.replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&amp;/g, "&");
    assert.ok(d && d.length >= 70 && d.length <= 155, `${s.id}: description length ${d?.length}`);
    assert.ok(!descs.has(d), `${s.id}: duplicate description with ${descs.get(d)}`);
    descs.set(d, s.id);
    assert.ok(!/<[^>]+\sstyle=/.test(page.replace(/<div class="demo__stage"[\s\S]*?<\/div>/g, '')), `${s.id}: inline style attribute`);
  }
});

test('index page lists every component', () => {
  const page = readFileSync(join(dist, 'components.html'), 'utf8');
  for (const s of specs) assert.ok(page.includes(`href="/components/${s.id}"`), `index misses ${s.id}`);
  assert.equal((page.match(/<h1[\s>]/g) || []).length, 1);
});
