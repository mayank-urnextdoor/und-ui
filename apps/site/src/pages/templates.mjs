// /templates (gallery), /templates/<slug> (full-page viewer) and /templates/<slug>/frame (the bare
// page the viewer and the gallery thumbnails load). Rendered from ctx.templates (src/data/30-templates.mjs),
// so the gallery shows whatever templates exist in src/content/templates/.
import { html, raw, jsonScript } from '../lib/html.mjs';
import { codeBlock } from '../views/partials/code.mjs';
import { icons } from '../views/partials/icons.mjs';

const WIDTHS = [
  ['full', 'Full width', icons.monitor],
  ['768', 'Tablet, 768 pixels', icons.tablet],
  ['390', 'Phone, 390 pixels', icons.phone],
];

// One self-contained snippet: markup, then the scoped CSS and the behaviour, if any.
export function bundleOf(t, ctx) {
  const parts = [t.html.trimEnd()];
  if (t.css) parts.push(`<style>\n${t.css.trimEnd()}\n</style>`);
  if (t.js) parts.push(`<script type="module">\n${t.js.trimEnd()}\n</script>`);
  return `<!-- ${t.title} template from ${ctx.site.baseUrl}/templates/${t.slug}. Needs UND UI loaded on the page (see /docs/getting-started). -->\n${parts.join('\n\n')}\n`;
}

function card(t) {
  return html`<li class="tpl-card" data-tpl-card data-cat="${t.category}" data-name="${(t.title + ' ' + t.category + ' ' + t.description).toLowerCase()}">
    <a class="tpl-card__link" href="${t.path}">
      <span class="tpl-thumb" inert aria-hidden="true"><iframe class="tpl-thumb__frame" data-src="${t.framePath}?mode=light&amp;thumb=1" title="" tabindex="-1" loading="lazy"></iframe></span>
      <span class="tpl-card__body">
        <span class="tpl-card__title">${t.title}</span>
        <span class="tpl-card__cat">${t.category}</span>
        <span class="tpl-card__desc">${t.description}</span>
      </span>
    </a>
  </li>`;
}

function gallery(ctx, scripts) {
  const list = ctx.templates;
  const cats = ctx.templateCategories;
  const n = list.length;
  const lead = n
    ? `${n} ready-made page${n === 1 ? '' : 's'} built only from UND UI components, in ${cats.length} categor${cats.length === 1 ? 'y' : 'ies'}. Open one to see it full size in light or dark, in any theme and at phone, tablet or desktop width, then copy the code.`
    : 'Ready-made pages built only from UND UI components. The first templates are on their way; this page lists them as soon as they are added.';
  const body = html`<article class="tpl-gallery">
  <header class="page-hero">
    <h1>Templates</h1>
    <p class="page-hero__lead">${lead}</p>
    <p class="page-hero__meta">Copy with the CLI: <code>npx @und-ui/cli template add &lt;name&gt;</code></p>
  </header>
  ${n ? html`<div class="tpl-tools" data-tpl-tools hidden>
    <label class="sr-only" for="tpl-q">Search templates</label>
    <input id="tpl-q" class="field-input" type="search" placeholder="Search templates" autocomplete="off" data-tpl-q>
    <div class="chip-row" role="group" aria-label="Category">
      <button type="button" class="chip" data-tpl-cat="" aria-pressed="true">All <span class="chip__n">${n}</span></button>
      ${cats.map((c) => html`<button type="button" class="chip" data-tpl-cat="${c.label}" aria-pressed="false">${c.label} <span class="chip__n">${c.count}</span></button>`)}
    </div>
    <p class="sr-only" role="status" data-tpl-status></p>
  </div>
  ${cats.map((c) => html`<section class="tpl-cat" data-tpl-section aria-labelledby="cat-${c.slug}">
    <h2 id="cat-${c.slug}">${c.label}</h2>
    <ul class="tpl-grid">${list.filter((t) => t.category === c.label).map(card)}</ul>
  </section>`)}
  <p class="comp-empty" data-tpl-empty hidden>No template matches that search.</p>` : html`<p class="tpl-none">No templates yet. See <a href="/components">the components</a> and <a href="/playground">the playground</a> in the meantime.</p>`}
</article>`;
  const md = ['# Templates', '', lead, '', ...cats.flatMap((c) => [`## ${c.label}`, '', ...list.filter((t) => t.category === c.label).map((t) => `- [${t.title}](${ctx.site.baseUrl}${t.path}): ${t.description}`), ''])].join('\n');
  return {
    path: '/templates',
    file: 'templates.html',
    title: 'Templates',
    description: n
      ? `${n} free page templates built with UND UI web components: dashboards, sign-in, marketing and more. Preview in any theme and copy the code.`
      : 'Free page templates built with UND UI web components. Preview them in any theme, light or dark, at any width, and copy the code.',
    section: 'templates',
    updated: ctx.und.syncedAt,
    breadcrumbs: [{ name: 'Templates', path: '/templates' }],
    sidebar: null,
    body,
    markdown: md,
    scripts,
    und: { autoload: false },
    jsonld: n ? [{ '@type': 'ItemList', name: 'UND UI templates', numberOfItems: n, itemListElement: list.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: ctx.site.baseUrl + t.path, name: t.title })) }] : [],
  };
}

function viewer(t, ctx, js) {
  const themes = ctx.themes || [{ id: 'nabh', name: 'Nabh' }];
  const bundle = bundleOf(t, ctx);
  const body = html`<article class="tpl-view" data-tpl-view>
  <header class="tpl-view__bar">
    <div class="tpl-view__title">
      <a class="tpl-view__back" href="/templates">${icons.back}<span>All templates</span></a>
      <h1>${t.title}</h1>
      <span class="tpl-card__cat">${t.category}</span>
    </div>
    <div class="tpl-view__controls js-only" data-tpl-controls>
      <div class="seg" role="group" aria-label="Preview width">${WIDTHS.map(([w, label, ico], i) => html`<button type="button" class="seg__btn" data-tpl-width="${w}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="${label}" title="${label}">${ico}</button>`)}</div>
      <button type="button" class="icon-btn" data-tpl-mode aria-pressed="false" aria-label="Dark preview" title="Dark preview">${icons.moon}</button>
      <label class="sr-only" for="tpl-theme">Theme</label>
      <select id="tpl-theme" class="field-select" data-tpl-theme>${themes.map((th) => html`<option value="${th.id}">${th.name}</option>`)}</select>
      <button type="button" class="btn btn--quiet" data-tpl-copy>${icons.copy}<span>Copy code</span></button>
      <a class="btn btn--quiet" href="${t.framePath}" target="_blank" rel="noopener" data-tpl-open>${icons.external}<span>Open</span></a>
    </div>
  </header>
  <p class="tpl-view__desc">${t.description}</p>
  <div class="tpl-stage" data-tpl-stage>
    <div class="tpl-stage__frame" data-tpl-frame-wrap>
      <iframe class="tpl-stage__iframe" data-tpl-frame src="${t.framePath}" title="${t.title} template preview" loading="eager"></iframe>
    </div>
  </div>
  <p class="sr-only" role="status" data-tpl-status></p>
  <section aria-labelledby="code" class="tpl-code">
    <h2 id="code">Code</h2>
    <p>Paste the markup into any page that loads UND UI (<a href="/docs/getting-started">getting started</a>). ${t.css ? 'The CSS is scoped to ' : ''}${t.css ? html`<code>.tpl-${t.slug}</code>` : ''}${t.css ? ', so it does not touch the rest of your page.' : ''} Or copy it with the CLI: <code>npx @und-ui/cli template add ${t.slug}</code>.</p>
    ${codeBlock(t.html, 'html', { title: `${t.slug}.html` })}
    ${t.css ? codeBlock(t.css, 'css', { title: `${t.slug}.css` }) : ''}
    ${t.js ? codeBlock(t.js, 'js', { title: `${t.slug}.js` }) : ''}
    ${t.tags.length ? html`<h3>Components used</h3><ul class="tpl-tags">${t.tags.map((tag) => {
      const c = (ctx.components || []).find((x) => x.tag === tag);
      return html`<li>${c ? html`<a href="${c.path}"><code>${tag}</code></a>` : html`<code>${tag}</code>`}</li>`;
    })}</ul>` : ''}
  </section>
  <script type="application/json" id="tpl-bundle">${jsonScript({ code: bundle })}</script>
</article>`;
  return {
    path: t.path,
    file: `templates/${t.slug}.html`,
    title: `${t.title} template`,
    description: `${t.description.replace(/\.$/, '')}. A free UND UI ${t.category.toLowerCase()} template: preview it live and copy the code.`.slice(0, 155),
    section: 'templates',
    updated: ctx.und.syncedAt,
    breadcrumbs: [{ name: 'Templates', path: '/templates' }, { name: t.title, path: t.path }],
    sidebar: null,
    body,
    markdown: `# ${t.title} template\n\n${t.description}\n\nCategory: ${t.category}. Components: ${t.tags.join(', ') || 'none'}.\n\n\`\`\`html\n${t.html}\`\`\`\n${t.css ? `\n\`\`\`css\n${t.css}\`\`\`\n` : ''}${t.js ? `\n\`\`\`js\n${t.js}\`\`\`\n` : ''}`,
    scripts: [js],
    und: { autoload: false },
  };
}

function frame(t, ctx, frameJs) {
  const pub = (f) => ctx.assets.publish(f, 'tpl');
  const css = [...ctx.templateShared.css, ...(t.cssFile ? [t.cssFile] : [])].map(pub);
  const js = [...ctx.templateShared.js, ...(t.jsFile ? [t.jsFile] : [])].map(pub);
  return {
    path: t.framePath,
    file: `templates/${t.slug}/frame.html`,
    title: `${t.title} template preview`,
    description: `The live preview frame of the ${t.title} template. Open the template page for controls and code.`,
    section: 'templates',
    robots: 'noindex, nofollow',
    bare: true,
    sidebar: null,
    body: html`${css.map((href) => html`<link rel="stylesheet" href="${href}">`)}${raw(t.html)}`,
    markdown: '',
    scripts: [frameJs, ...js],
    und: { autoload: true },
  };
}

export async function pages(ctx) {
  const js = ctx.assets.js('templates.js');
  const thumbs = ctx.assets.js('thumbs.js');
  const frameJs = ctx.assets.js('template-frame.js');
  return [
    gallery(ctx, [js, thumbs]),
    ...ctx.templates.flatMap((t) => [viewer(t, ctx, js), frame(t, ctx, frameJs)]),
  ];
}
