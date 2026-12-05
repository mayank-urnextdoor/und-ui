// ctx.templates: the page templates in src/content/templates/. The template builders write
//   <slug>.html  first line: <!-- template: {"title":"...","category":"...","description":"..."} -->
//   <slug>.css   optional, every rule scoped under .tpl-<slug>
//   <slug>.js    optional, a module that only touches its own .tpl-<slug> root
// Files starting with "_" (for example _icons.js) are shared helpers loaded into every template frame.
// The gallery and viewer pages render from whatever exists, so an empty folder is fine.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const SLUG = /^[a-z0-9][a-z0-9-]{0,60}$/;
const HEAD = /^<!--\s*template:\s*(\{.*?\})\s*-->\s*\r?\n?/;

export function parseTemplate(file, text) {
  const m = HEAD.exec(text);
  if (!m) throw new Error(`templates: ${file} must start with <!-- template: {"title","category","description"} -->`);
  let meta;
  try {
    meta = JSON.parse(m[1]);
  } catch (e) {
    throw new Error(`templates: ${file} has invalid JSON in its first line (${e.message})`, { cause: e });
  }
  for (const k of ['title', 'category', 'description']) {
    if (typeof meta[k] !== 'string' || !meta[k].trim()) throw new Error(`templates: ${file} needs a "${k}" string`);
  }
  // Keep licence and notice comments in the copyable source; drop only the metadata line.
  return { meta, html: text.slice(m[0].length).replace(/\r\n/g, '\n').trim() + '\n' };
}

export default async (ctx) => {
  const dir = join(ctx.root, 'src/content/templates');
  const files = existsSync(dir) ? readdirSync(dir).sort() : [];
  const shared = {
    css: files.filter((f) => f.startsWith('_') && f.endsWith('.css')).map((f) => join(dir, f)),
    js: files.filter((f) => f.startsWith('_') && f.endsWith('.js')).map((f) => join(dir, f)),
  };
  const list = [];
  for (const f of files) {
    if (!f.endsWith('.html') || f.startsWith('_')) continue;
    const slug = f.slice(0, -5);
    if (!SLUG.test(slug)) throw new Error(`templates: bad file name ${f} (use lowercase letters, digits and dashes)`);
    const { meta, html } = parseTemplate(f, readFileSync(join(dir, f), 'utf8'));
    const cssFile = join(dir, `${slug}.css`);
    const jsFile = join(dir, `${slug}.js`);
    list.push({
      slug,
      title: meta.title.trim(),
      category: meta.category.trim(),
      description: meta.description.trim(),
      html,
      css: existsSync(cssFile) ? readFileSync(cssFile, 'utf8').replace(/\r\n/g, '\n') : '',
      js: existsSync(jsFile) ? readFileSync(jsFile, 'utf8').replace(/\r\n/g, '\n') : '',
      cssFile: existsSync(cssFile) ? cssFile : null,
      jsFile: existsSync(jsFile) ? jsFile : null,
      tags: [...new Set([...html.matchAll(/<(und-[a-z0-9-]+)/g)].map((x) => x[1]))].sort(),
      path: `/templates/${slug}`,
      framePath: `/templates/${slug}/frame`,
    });
  }
  const catSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const cats = [...new Set(list.map((t) => t.category))].sort((a, b) => a.localeCompare(b));
  ctx.templates = list.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
  ctx.templateCategories = cats.map((label) => ({ label, slug: catSlug(label), count: list.filter((t) => t.category === label).length }));
  ctx.templateShared = shared;
};
