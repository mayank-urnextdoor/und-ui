// Docs checks. Reads src/content/docs and the built dist/ (run `node build.mjs` first).
//   node --test tests/docs.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { splitFrontMatter, extractFaq, GROUPS } from '../src/data/20-docs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const srcDir = join(root, 'src/content/docs');
const EM_DASH = String.fromCharCode(0x2014);

const docs = readdirSync(srcDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const src = readFileSync(join(srcDir, f), 'utf8');
    return { slug: f.replace(/\.md$/, ''), src, ...splitFrontMatter(src, f) };
  });

const built = (rel) => join(dist, rel);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function resolves(path) {
  const p = decodeURIComponent(path.split('#')[0].split('?')[0]);
  if (p === '/') return existsSync(built('index.html'));
  const clean = p.replace(/\/$/, '');
  if (existsSync(built(clean + '.html'))) return true;
  if (existsSync(built(join(clean, 'index.html')))) return true;
  return existsSync(built(clean)) && statSync(built(clean)).isFile();
}

test('dist/ exists (run node build.mjs first)', () => {
  assert.ok(existsSync(built('docs.html')), 'dist/docs.html missing');
});

test('every doc has title, description (70 to 155), group, order and updated', () => {
  const descs = new Set();
  for (const d of docs) {
    const { title, description, group, order, updated } = d.data;
    assert.ok(title && String(title).length <= 50, `${d.slug}: title missing or over 50 chars`);
    assert.ok(description, `${d.slug}: no description`);
    assert.ok(description.length >= 70 && description.length <= 155, `${d.slug}: description is ${description.length} chars`);
    assert.ok(!descs.has(description), `${d.slug}: duplicate description`);
    descs.add(description);
    assert.ok(GROUPS.includes(group), `${d.slug}: bad group ${group}`);
    assert.equal(typeof order, 'number', `${d.slug}: order must be a number`);
    assert.match(String(updated instanceof Date ? updated.toISOString() : updated), /^\d{4}-\d{2}-\d{2}/, `${d.slug}: updated`);
  }
});

test('no em dash in doc sources or built docs pages', () => {
  for (const d of docs) {
    assert.ok(!d.src.includes(EM_DASH), `${d.slug}.md contains an em dash`);
    const page = readFileSync(built(`docs/${d.slug}.html`), 'utf8');
    assert.ok(!page.includes(EM_DASH), `docs/${d.slug}.html contains an em dash`);
  }
});

test('every docs page is built with one h1, a title within 65 chars and a markdown twin', () => {
  for (const slug of ['index', ...docs.map((d) => d.slug)]) {
    const page = readFileSync(built(slug === 'index' ? 'docs.html' : `docs/${slug}.html`), 'utf8');
    assert.equal((page.match(/<h1[\s>]/g) || []).length, 1, `docs/${slug}: needs exactly one h1`);
    const title = decode(/<title>([^<]*)<\/title>/.exec(page)?.[1] ?? '');
    assert.ok(title.endsWith(' | UND UI') && title.length <= 65, `docs/${slug}: title "${title}"`);
    const twin = slug === 'index' ? 'docs.md' : `docs/${slug}.md`;
    assert.ok(existsSync(built(twin)), `markdown twin ${twin} missing`);
    assert.ok(readFileSync(built(twin), 'utf8').includes('# '), `${twin} is empty`);
  }
});

test('every internal link in docs pages resolves to a built file', () => {
  const broken = [];
  for (const slug of ['index', ...docs.map((d) => d.slug)]) {
    const page = readFileSync(built(slug === 'index' ? 'docs.html' : `docs/${slug}.html`), 'utf8');
    const main = /<main[\s\S]*<\/main>/.exec(page)?.[0] ?? page;
    for (const m of main.matchAll(/href="([^"]+)"/g)) {
      const href = decode(m[1]);
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      if (!resolves(href)) broken.push(`docs/${slug}: ${href}`);
    }
  }
  assert.deepEqual(broken, []);
});

test('the FAQ doc yields visible question and answer pairs', () => {
  const faq = docs.find((d) => d.slug === 'faq');
  assert.ok(faq, 'faq.md missing');
  const items = extractFaq(faq.body);
  assert.ok(items.length >= 12 && items.length <= 15, `faq has ${items.length} questions`);
  const page = readFileSync(built('docs/faq.html'), 'utf8');
  assert.ok(page.includes('"FAQPage"'), 'FAQPage JSON-LD missing');
  for (const { q, a } of items) {
    assert.ok(a.length > 20, `answer too short for "${q}"`);
  }
});
