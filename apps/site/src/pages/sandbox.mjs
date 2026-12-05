// /sandbox: every component's first example on one page, inside one stage you can switch between
// themes, light and dark, more contrast, densities and right-to-left. A quick way to check that a
// theme or a change holds up across the whole library.
import { html, raw } from '../lib/html.mjs';

export async function pages(ctx) {
  const js = ctx.assets.js('sandbox.js');
  const by = new Map(ctx.components.map((c) => [c.id, c]));
  const themes = ctx.themes || [{ id: 'ujala', name: 'Ujala' }];
  const sel = (name, label, opts) => html`<label class="sb-field">${label}<select class="field-select" data-sb="${name}">${opts.map(([v, l]) => html`<option value="${v}">${l}</option>`)}</select></label>`;
  const n = ctx.components.filter((c) => c.demos.length).length;
  const body = html`<article class="sb">
  <header class="page-hero">
    <h1>Sandbox</h1>
    <p class="page-hero__lead">The first example of ${n} components on one page. Switch theme, mode, contrast, density and text direction to see the whole library change at once.</p>
  </header>
  <div class="sb-bar card-surface js-only" data-sb-bar>
    ${sel('theme', 'Theme', themes.map((t) => [t.id, t.name]))}
    ${sel('mode', 'Mode', [['light', 'Light'], ['dark', 'Dark']])}
    ${sel('contrast', 'Contrast', [['', 'Default'], ['more', 'More']])}
    ${sel('density', 'Density', [['', 'Default'], ['compact', 'Compact'], ['comfortable', 'Comfortable'], ['touch', 'Touch']])}
    ${sel('dir', 'Direction', [['ltr', 'Left to right'], ['rtl', 'Right to left']])}
    <label class="sb-field">Find<input class="field-input" type="search" data-sb-q placeholder="Component name" autocomplete="off"></label>
  </div>
  <div class="sb-stage" data-sb-stage data-und-theme="ujala" data-und-mode="light" dir="ltr">
    ${ctx.categories.map((cat) => html`<section class="sb-cat" aria-labelledby="sb-${cat.slug}" data-sb-cat>
      <h2 id="sb-${cat.slug}">${cat.label}</h2>
      <div class="sb-grid">${cat.components.map((id) => by.get(id)).filter((c) => c && c.demos.length).map((c) => html`<section class="sb-item" data-sb-item data-name="${(c.name + ' ' + c.tag).toLowerCase()}" aria-label="${c.name}">
        <h3><a href="${c.path}">${c.name}</a></h3>
        <div class="sb-demo">${raw(c.demos[0].html)}</div>
      </section>`)}</div>
    </section>`)}
  </div>
</article>`;
  return [{
    path: '/sandbox',
    file: 'sandbox.html',
    title: 'Sandbox',
    description: `Every UND UI component on one page. Switch theme, dark mode, contrast, density and right-to-left to check the whole library at once.`,
    section: 'sandbox',
    updated: ctx.und.syncedAt,
    breadcrumbs: [{ name: 'Sandbox', path: '/sandbox' }],
    sidebar: null,
    body,
    markdown: `# Sandbox\n\nEvery UND UI component's first example on one page at ${ctx.site.baseUrl}/sandbox, with switches for theme, mode, contrast, density and text direction.\n`,
    scripts: [js],
    und: { autoload: true },
  }];
}
