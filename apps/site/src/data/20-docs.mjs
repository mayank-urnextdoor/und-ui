// ctx.docs and ctx.docGroups from src/content/docs/*.md.
//
// Each file starts with YAML front matter (title, description, group, order, updated,
// optional navTitle). The body is rendered with renderMarkdown(); the source Markdown
// (front matter stripped) is kept as the page's Markdown twin. The FAQ doc also gets
// `faq: [{ q, a }]` from its question headings and the first paragraph under each.

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { Lexer } from 'marked';
import { renderMarkdown } from '../lib/markdown.mjs';

export const GROUPS = ['Get started', 'Foundations', 'Guides', 'For AI agents', 'Project'];

const FM = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export function splitFrontMatter(src, file = 'doc') {
  const m = FM.exec(src);
  if (!m) throw new Error(`${file}: missing YAML front matter`);
  return { data: parseYaml(m[1]) ?? {}, body: src.slice(m[0].length).replace(/^\s+/, '') };
}

// Plain text of inline Markdown: links keep their text, code and emphasis marks go.
export function plainText(md) {
  return String(md)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Question headings (H2/H3 ending in "?") and the first paragraph after each.
export function extractFaq(md) {
  const tokens = new Lexer().lex(md);
  const faq = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type !== 'heading' || (t.depth !== 2 && t.depth !== 3)) continue;
    const q = plainText(t.text);
    if (!q.endsWith('?')) continue;
    for (let j = i + 1; j < tokens.length && tokens[j].type !== 'heading'; j++) {
      if (tokens[j].type === 'paragraph') {
        faq.push({ q, a: plainText(tokens[j].text) });
        break;
      }
    }
  }
  return faq;
}

export default async function docsData(ctx) {
  const dir = join(ctx.root, 'src/content/docs');
  const docs = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
    const slug = f.replace(/\.md$/, '');
    const { data, body } = splitFrontMatter(readFileSync(join(dir, f), 'utf8'), f);
    for (const key of ['title', 'description', 'group', 'order', 'updated']) {
      if (data[key] === undefined || data[key] === null || data[key] === '') throw new Error(`${f}: front matter needs "${key}"`);
    }
    if (!GROUPS.includes(data.group)) throw new Error(`${f}: unknown group "${data.group}" (use one of ${GROUPS.join(', ')})`);
    const updated = data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : String(data.updated);
    const { html, toc } = renderMarkdown(body, { ctx });
    const doc = {
      slug,
      path: `/docs/${slug}`,
      title: String(data.title),
      navTitle: data.navTitle ? String(data.navTitle) : undefined,
      description: String(data.description).trim(),
      group: data.group,
      order: Number(data.order),
      updated,
      html,
      toc,
      markdown: body.trim() + '\n',
    };
    if (slug === 'faq') doc.faq = extractFaq(body);
    docs.push(doc);
  }

  // The CLI guide lives in the repo (docs/cli.md, staged by und-source) so it has one source of truth.
  const cliMd = join(ctx.root, '.cache/und-ui/docs/cli.md');
  if (!docs.some((d) => d.slug === 'cli') && existsSync(cliMd)) {
    const body = readFileSync(cliMd, 'utf8').replace(/\r\n/g, '\n').replace(/^# .*\n+/, '');
    const { html, toc } = renderMarkdown(body, { ctx });
    docs.push({
      slug: 'cli',
      path: '/docs/cli',
      title: 'CLI',
      navTitle: 'CLI',
      description: 'The und command line: set up a project, add components, read docs offline, copy templates, create themes and check an install.',
      group: 'Get started',
      order: 4.5,
      updated: ctx.und.syncedAt,
      html,
      toc,
      markdown: body.trim() + '\n',
    });
  }

  const gi = (g) => GROUPS.indexOf(g);
  docs.sort((a, b) => gi(a.group) - gi(b.group) || a.order - b.order || a.title.localeCompare(b.title));

  ctx.docs = docs;
  ctx.docGroups = GROUPS.map((label) => ({ label, items: docs.filter((d) => d.group === label).map((d) => d.slug) })).filter(
    (g) => g.items.length,
  );
}
