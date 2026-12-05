// LLM-facing files (https://llmstxt.org):
//   dist/llms.txt             H1, blockquote summary, key facts, then link lists: Docs,
//                             Components (one section per category), Optional. Every link
//                             points at the page's Markdown twin (<path>.md, hook 10).
//   dist/llms-full.txt        every indexable page's Markdown in one file (home, docs,
//                             components, then the rest). Must stay under 1.5 MB.
//   dist/llms-components.txt  compact API reference of every <und-*> element from the
//                             Custom Elements Manifest: attributes, events, slots, parts,
//                             CSS custom properties.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isIndexable, canonicalUrl, mdTwinPath, textOf } from '../lib/seo.mjs';

export const LLMS_FULL_MAX = 1.5 * 1024 * 1024;

const oneLine = (s) => textOf(s ?? '').replace(/\s+/g, ' ').trim();

function componentList(ctx) {
  const c = ctx.components;
  if (!c) return [];
  return Array.isArray(c) ? c : Object.values(c);
}

// The category of a component page: page.category, else the matching ctx.components entry.
function categoryOf(ctx, page) {
  if (page.category) return page.category;
  const id = page.path.split('/').pop();
  const comp = componentList(ctx).find((x) => x && (x.id === id || x.slug === id || x.tag === `und-${id}`));
  const cat = comp?.category;
  if (!cat) return 'Other';
  if (typeof cat === 'string') {
    const named = Array.isArray(ctx.categories) ? ctx.categories.find((k) => k?.id === cat || k?.slug === cat) : null;
    return named?.name ?? named?.label ?? cat.charAt(0).toUpperCase() + cat.slice(1);
  }
  return cat.name ?? cat.label ?? 'Other';
}

export default async function llms(ctx) {
  const { site, und } = ctx;
  const pages = ctx.pages.filter((p) => isIndexable(ctx, p));
  const link = (p) => `- [${p.title}](${site.baseUrl}${mdTwinPath(p.path)})${p.description ? `: ${oneLine(p.description)}` : ''}`;
  const bySection = (s) => pages.filter((p) => p.section === s && p.path !== `/${s}`);
  const hub = (s) => pages.find((p) => p.path === `/${s}`);

  const docs = bySection('docs');
  const comps = bySection('components');
  const groups = new Map();
  for (const p of comps) {
    const cat = categoryOf(ctx, p);
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(p);
  }

  const counts = und?.counts ?? {};
  const out = [];
  out.push(`# ${site.brand}`, '');
  out.push(`> ${site.description}`, '');
  out.push(
    `${site.brand} is published by ${site.org.name} under the ${site.license} licence. Current version: ${und?.version}. ` +
      `Source: ${site.repoUrl}. npm scope: @und-ui (${site.npmOrgUrl}). Flutter: ${site.pubDevUrl}.`,
    '',
    `Key facts: ${counts.elements ?? 'about 118'} custom elements (prefix \`und-\`), ${counts.themes ?? 6} built-in themes, ` +
      `${counts.tokens ?? 'hundreds of'} design tokens, ${counts.packages ?? 12} npm packages. ` +
      'Every page below has a Markdown twin (the .md URL linked here); the HTML page is the same URL without .md. ' +
      `Full text in one file: ${site.baseUrl}/llms-full.txt. Compact element API: ${site.baseUrl}/llms-components.txt.`,
    '',
  );

  out.push('## Docs', '');
  if (hub('docs')) out.push(link(hub('docs')));
  for (const p of docs) out.push(link(p));
  out.push('');

  out.push('## Components', '');
  if (hub('components')) out.push(link(hub('components')));
  out.push(`- [Element API reference](${site.baseUrl}/llms-components.txt): every element's attributes, events, slots, parts and CSS properties`, '');
  for (const [cat, list] of [...groups].sort((a, b) => a[0].localeCompare(b[0]))) {
    out.push(`## Components: ${cat}`, '');
    for (const p of list.sort((a, b) => a.title.localeCompare(b.title))) out.push(link(p));
    out.push('');
  }

  const listed = new Set([...docs, ...comps, hub('docs'), hub('components')].filter(Boolean));
  const rest = pages.filter((p) => !listed.has(p) && p.path !== '/');
  out.push('## Optional', '');
  for (const p of rest) out.push(link(p));
  out.push(
    `- [Full text](${site.baseUrl}/llms-full.txt): every page above in one Markdown file`,
    `- [Source code](${site.repoUrl}): the UND UI monorepo on GitHub`,
    `- [Changelog source](${site.repoUrl}/blob/main/CHANGELOG.md): release notes`,
    '',
  );
  ctx.write('llms.txt', out.join('\n'));

  // ---- llms-full.txt ----
  const order = (p) => (p.path === '/' ? 0 : p.section === 'docs' ? 1 : p.section === 'components' ? 2 : 3);
  const full = [
    `# ${site.brand}: full documentation`,
    '',
    `> ${site.description}`,
    '',
    `Generated ${ctx.buildDate} from ${site.baseUrl} (UND UI ${und?.version}). Each section starts with its canonical URL.`,
    '',
  ];
  for (const p of [...pages].filter((x) => x.markdown).sort((a, b) => order(a) - order(b))) {
    full.push('---', '', `Source: ${canonicalUrl(ctx, p.path)}${p.updated ? ` (updated ${p.updated})` : ''}`, '', String(p.markdown).trim(), '');
  }
  const fullText = full.join('\n');
  if (Buffer.byteLength(fullText) > LLMS_FULL_MAX) {
    throw new Error(`llms-full.txt is ${(Buffer.byteLength(fullText) / 1048576).toFixed(2)} MB (limit 1.5 MB): trim page markdown`);
  }
  ctx.write('llms-full.txt', fullText);

  // ---- llms-components.txt ----
  ctx.write('llms-components.txt', componentsReference(ctx));
}

export function componentsReference(ctx) {
  const { site, und } = ctx;
  const cem = JSON.parse(readFileSync(join(ctx.root, '.cache/und-ui/custom-elements.json'), 'utf8'));
  const pagePaths = new Set(ctx.pages.map((p) => p.path));
  const decls = [];
  for (const m of cem.modules ?? []) for (const d of m.declarations ?? []) if (d.tagName) decls.push(d);
  decls.sort((a, b) => a.tagName.localeCompare(b.tagName));

  const out = [
    `# ${site.brand} element API reference (${und?.version})`,
    '',
    `> Every ${site.brand} custom element with its attributes, events, slots, CSS parts and CSS custom properties, generated from the Custom Elements Manifest.`,
    '',
    `Load: \`<script type="module" src="https://cdn.jsdelivr.net/npm/@und-ui/core@${und?.version}/dist/cdn/autoloader.js"></script>\` or \`npm i @und-ui/core\`. ` +
      `Docs: ${site.baseUrl}/components. Attribute types are TypeScript; "=" gives the default.`,
    '',
  ];
  for (const d of decls) {
    const id = d.tagName.replace(/^und-/, '');
    const page = pagePaths.has(`/components/${id}`) ? ` (${site.baseUrl}/components/${id})` : '';
    out.push(`## <${d.tagName}>${page}`, '');
    const summary = oneLine(d.summary || d.description || '').slice(0, 400);
    if (summary) out.push(summary, '');
    const attrs = (d.attributes ?? []).filter((a) => a.name);
    if (attrs.length) {
      out.push('Attributes:');
      for (const a of attrs) {
        const type = a.type?.text ? `: ${oneLine(a.type.text)}` : '';
        const def = a.default !== undefined ? ` = ${a.default}` : '';
        out.push(`- ${a.name}${type}${def}${a.description ? `. ${oneLine(a.description)}` : ''}`);
      }
    }
    const lines = (label, list, fmt) => {
      if (list?.length) {
        out.push(`${label}:`);
        for (const x of list) out.push(fmt(x));
      }
    };
    lines('Events', d.events, (e) => `- ${e.name}${e.type?.text ? ` (${oneLine(e.type.text)})` : ''}${e.description ? `. ${oneLine(e.description)}` : ''}`);
    lines('Slots', d.slots, (s) => `- ${s.name || '(default)'}${s.description ? `. ${oneLine(s.description)}` : ''}`);
    lines('CSS parts', d.cssParts, (s) => `- ${s.name}${s.description ? `. ${oneLine(s.description)}` : ''}`);
    lines('CSS properties', d.cssProperties, (s) => `- ${s.name}${s.description ? `. ${oneLine(s.description)}` : ''}`);
    lines('CSS states', d.cssStates, (s) => `- ${s.name}${s.description ? `. ${oneLine(s.description)}` : ''}`);
    out.push('');
  }
  return out.join('\n');
}
