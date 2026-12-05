// Templates, themes, theme builder, blog, sandbox and community checks. Reads src/content and dist/
// (run `node build.mjs` first).   node --test tests/templates.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseTemplate, SLUG } from '../src/data/30-templates.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const dir = join(root, 'src/content/templates');
const files = existsSync(dir) ? readdirSync(dir) : [];
const slugs = files.filter((f) => f.endsWith('.html') && !f.startsWith('_')).map((f) => f.slice(0, -5));
const read = (rel) => readFileSync(join(dist, rel), 'utf8');

test('every template has valid metadata and a safe slug', () => {
  for (const s of slugs) {
    assert.match(s, SLUG, s);
    const { meta } = parseTemplate(`${s}.html`, readFileSync(join(dir, `${s}.html`), 'utf8'));
    for (const k of ['title', 'category', 'description']) assert.ok(meta[k]?.trim(), `${s}: ${k}`);
  }
});

test('template CSS is scoped under .tpl-<slug>', () => {
  for (const s of slugs) {
    const p = join(dir, `${s}.css`);
    if (!existsSync(p)) continue;
    const css = readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    // Every top-level selector list (outside @-rule preludes) must mention the scope class.
    for (const m of css.matchAll(/(^|[{}])\s*([^@{}\s][^{}]*)\{/g)) {
      const sel = m[2].trim();
      if (!sel || /^(from|to|\d+%)/.test(sel)) continue;
      for (const part of sel.split(',')) assert.ok(part.includes(`.tpl-${s}`) || /^(from|to|\d+%)$/.test(part.trim()), `${s}.css: "${part.trim()}" is not scoped`);
    }
  }
});

test('gallery, viewer and frame pages exist for every template', () => {
  const gallery = read('templates.html');
  for (const s of slugs) {
    assert.ok(gallery.includes(`href="/templates/${s}"`), `gallery links ${s}`);
    const viewer = read(`templates/${s}.html`);
    assert.ok(viewer.includes(`src="/templates/${s}/frame"`), `${s}: viewer frames the template`);
    assert.ok(viewer.includes('id="tpl-bundle"'), `${s}: copy bundle`);
    const frame = read(`templates/${s}/frame.html`);
    assert.match(frame, /<meta name="robots" content="noindex, nofollow"/, `${s}: frame noindex`);
    assert.ok(frame.includes(`tpl-${s}`), `${s}: frame has the template root`);
    if (existsSync(join(dir, `${s}.js`))) assert.match(frame, new RegExp(`/assets/tpl/${s}\\.[0-9a-f]{10}\\.js`), `${s}: script published`);
  }
  for (const f of files.filter((x) => x.startsWith('_'))) assert.ok(!gallery.includes(`/templates/${f.replace(/\.\w+$/, '')}"`), `${f} not listed`);
});

test('new site pages are built', () => {
  for (const f of ['themes.html', 'themes/builder.html', 'sandbox.html', 'blog.html', 'community.html', 'docs/cli.html']) assert.ok(existsSync(join(dist, f)), f);
  const posts = readdirSync(join(root, 'src/content/blog')).filter((f) => f.endsWith('.md'));
  assert.ok(posts.length >= 2, 'at least two blog posts');
  for (const p of posts) assert.ok(existsSync(join(dist, 'blog', p.replace(/\.md$/, '.html'))), p);
});

test('themes page lists every shipped theme', () => {
  const html = read('themes.html');
  const themeDir = join(root, '.cache/und-ui/tokens/css/themes');
  const ids = readdirSync(themeDir).filter((f) => f.endsWith('.css')).map((f) => f.slice(0, -4));
  for (const id of ids) assert.ok(html.includes(`data-th-pick="${id}"`), id);
});
