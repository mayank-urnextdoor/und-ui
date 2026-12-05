// /blog and /blog/<slug> from src/content/blog/*.md (front matter: title, description, date, author).
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { html, raw } from '../lib/html.mjs';
import { renderMarkdown } from '../lib/markdown.mjs';
import { splitFrontMatter } from '../data/20-docs.mjs';

const iso = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));
const human = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function loadPosts(root) {
  const dir = join(root, 'src/content/blog');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, body } = splitFrontMatter(readFileSync(join(dir, f), 'utf8'), f);
      for (const k of ['title', 'description', 'date', 'author']) if (!data[k]) throw new Error(`blog/${f}: front matter needs "${k}"`);
      const slug = f.slice(0, -3);
      return { slug, path: `/blog/${slug}`, title: String(data.title), description: String(data.description).trim(), date: iso(data.date), author: String(data.author), body };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function pages(ctx) {
  const posts = loadPosts(ctx.root);
  const list = html`<article class="blog">
  <header class="page-hero">
    <h1>Blog</h1>
    <p class="page-hero__lead">Notes from the people building UND UI: what we shipped, why, and what is still rough.</p>
  </header>
  <ul class="blog-list">${posts.map((p) => html`<li class="blog-card card-surface">
    <p class="blog-meta"><time datetime="${p.date}">${human(p.date)}</time> · ${p.author}</p>
    <h2><a href="${p.path}">${p.title}</a></h2>
    <p>${p.description}</p>
  </li>`)}</ul>
</article>`;

  const out = [{
    path: '/blog',
    file: 'blog.html',
    title: 'Blog',
    description: 'News and notes from the UND UI team: releases, design decisions, templates, themes and what is still experimental.',
    section: 'blog',
    updated: posts[0]?.date ?? ctx.und.syncedAt,
    breadcrumbs: [{ name: 'Blog', path: '/blog' }],
    sidebar: null,
    body: list,
    markdown: `# Blog\n\n${posts.map((p) => `- [${p.title}](${ctx.site.baseUrl}${p.path}) (${p.date}): ${p.description}`).join('\n')}\n`,
    und: { autoload: false },
  }];

  for (const p of posts) {
    const { html: rendered, toc } = renderMarkdown(p.body, { ctx });
    out.push({
      path: p.path,
      file: `blog/${p.slug}.html`,
      title: p.title,
      description: p.description,
      section: 'blog',
      updated: p.date,
      breadcrumbs: [{ name: 'Blog', path: '/blog' }, { name: p.title, path: p.path }],
      sidebar: null,
      toc: toc.filter((t) => t.level === 2),
      og: { type: 'article' },
      jsonld: [{ '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, author: { '@type': 'Organization', name: p.author }, url: ctx.site.baseUrl + p.path }],
      body: html`<article class="doc-article blog-post">
  <header>
    <p class="blog-meta"><a href="/blog">Blog</a> · <time datetime="${p.date}">${human(p.date)}</time> · ${p.author}</p>
    <h1>${p.title}</h1>
    <p class="lead">${p.description}</p>
  </header>
  ${raw(rendered.toString())}
</article>`,
      markdown: `# ${p.title}\n\n${p.date}, ${p.author}\n\n${p.body.trim()}\n`,
      und: { autoload: false },
    });
  }
  return out;
}
