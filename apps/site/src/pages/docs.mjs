// /docs (overview of every guide, by group) and /docs/<slug> (one page per ctx.docs entry).
// The layout adds the WebPage node (TechArticle for section 'docs': headline, dateModified,
// isPartOf #website, about #software), the BreadcrumbList and the FAQPage from page.faq.
import { html, raw } from '../lib/html.mjs';
import { updatedLine } from '../views/partials/breadcrumbs.mjs';

const GROUP_INTRO = {
  'Get started': 'Install UND UI and put a first component on a page, on the web or in a native app.',
  Foundations: 'Themes, tokens, type, motion and contrast: the shared base every component is built on.',
  Guides: 'How to use UND UI well: pages without JavaScript, forms, icons, performance, accessibility and security.',
  'For AI agents': 'Machine-readable docs and rules for coding agents that write UND UI code.',
  Project: 'Questions, contributing and the licence.',
};

const groupId = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// The first numbered list under "Quick start with a CDN" in getting-started.md.
function howToSteps(markdown) {
  const section = markdown.split(/^## /m).find((s) => s.startsWith('Quick start with a CDN'));
  if (!section) return [];
  return [...section.matchAll(/^\d+\.\s+(.+)$/gm)].map((m) => m[1].replace(/[`*]/g, '').trim());
}

function docPage(ctx, doc, prev, next) {
  const { baseUrl } = ctx.site;
  const body = html`<article class="prose doc">
<h1>${doc.title}</h1>
${updatedLine(doc)}
${raw(doc.html.toString())}
${prev || next ? html`<nav class="doc-pager" aria-label="Previous and next page">${prev ? html`<a class="doc-pager__link doc-pager__link--prev" href="${prev.path}" rel="prev"><span class="doc-pager__dir">Previous</span><span class="doc-pager__title">${prev.navTitle || prev.title}</span></a>` : ''}${next ? html`<a class="doc-pager__link doc-pager__link--next" href="${next.path}" rel="next"><span class="doc-pager__dir">Next</span><span class="doc-pager__title">${next.navTitle || next.title}</span></a>` : ''}</nav>` : ''}
</article>`;

  const jsonld = [];
  if (doc.slug === 'getting-started') {
    const steps = howToSteps(doc.markdown);
    if (steps.length) {
      jsonld.push({
        '@type': 'HowTo',
        '@id': `${baseUrl}${doc.path}#howto`,
        name: 'Put a UND UI component on a page with a CDN',
        description: doc.description,
        isPartOf: { '@id': `${baseUrl}${doc.path}#webpage` },
        about: { '@id': `${baseUrl}/#software` },
        step: steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, name: text, text, url: `${baseUrl}${doc.path}#quick-start-with-a-cdn` })),
      });
    }
  }

  return {
    path: doc.path,
    file: `docs/${doc.slug}.html`,
    title: doc.title,
    description: doc.description,
    section: 'docs',
    updated: doc.updated,
    breadcrumbs: [
      { name: 'Docs', path: '/docs' },
      { name: doc.navTitle || doc.title, path: doc.path },
    ],
    og: { type: 'article' },
    sidebar: 'docs',
    toc: doc.toc,
    body,
    markdown: `# ${doc.title}\n\n${doc.markdown}`,
    faq: doc.faq,
    jsonld,
    und: { autoload: false },
  };
}

function indexPage(ctx) {
  const bySlug = new Map(ctx.docs.map((d) => [d.slug, d]));
  const groups = ctx.docGroups.map((g) => ({ ...g, docs: g.items.map((s) => bySlug.get(s)).filter(Boolean) }));
  const updated = ctx.docs.map((d) => d.updated).sort().at(-1);
  const lead =
    'Guides for using UND UI on the web and in native apps: how to install it, how theming and tokens work, and how to build pages that are fast, accessible and secure. For each element\'s API, see Components.';

  const body = html`<article class="prose doc docs-index">
<h1>Documentation</h1>
${updatedLine({ updated })}
<p class="lead">Guides for using UND UI on the web and in native apps: how to install it, how theming and tokens work, and how to build pages that are fast, accessible and secure. For each element's attributes, events and slots, see <a href="/components">Components</a>. New here? Start with <a href="/docs/getting-started">Getting started</a>.</p>
${groups.map((g) => html`<section class="docs-group" aria-labelledby="${groupId(g.label)}">
<h2 id="${groupId(g.label)}">${g.label}</h2>
<p>${GROUP_INTRO[g.label] || ''}</p>
<ul class="docs-cards">${g.docs.map((d) => html`<li class="docs-card"><a class="docs-card__link" href="${d.path}">${d.navTitle || d.title}</a><p class="docs-card__desc">${d.description}</p></li>`)}</ul>
</section>`)}
</article>`;

  const markdown = [
    '# Documentation',
    '',
    lead,
    '',
    ...groups.flatMap((g) => [`## ${g.label}`, '', GROUP_INTRO[g.label] || '', '', ...g.docs.map((d) => `- [${d.title}](${ctx.site.baseUrl}${d.path}): ${d.description}`), '']),
  ].join('\n');

  return {
    path: '/docs',
    file: 'docs.html', // nginx: try_files $uri $uri.html, so /docs -> docs.html
    title: 'Documentation',
    description: `UND UI documentation: install, theming, design tokens, frameworks, native apps, accessibility, performance and security, in ${ctx.docs.length} guides.`,
    section: 'docs',
    updated,
    breadcrumbs: [{ name: 'Docs', path: '/docs' }],
    sidebar: 'docs',
    toc: groups.map((g) => ({ id: groupId(g.label), text: g.label, level: 2 })),
    body,
    markdown,
    jsonld: [],
    und: { autoload: false },
  };
}

export async function pages(ctx) {
  const ordered = ctx.docGroups.flatMap((g) => g.items).map((s) => ctx.docs.find((d) => d.slug === s));
  const out = [indexPage(ctx)];
  ordered.forEach((doc, i) => out.push(docPage(ctx, doc, ordered[i - 1], ordered[i + 1])));
  return out;
}
