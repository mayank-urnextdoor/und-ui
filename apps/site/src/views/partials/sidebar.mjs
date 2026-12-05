import { html } from '../../lib/html.mjs';

export function sidebar(ctx, page) {
  if (!page.sidebar) return '';
  const cur = (p) => (p === page.path ? html` aria-current="page"` : '');
  let groups = [];
  if (page.sidebar === 'components') {
    const byId = new Map((ctx.components || []).map((c) => [c.id, c]));
    groups = (ctx.categories || []).map((cat) => ({
      label: cat.label,
      items: (cat.components || []).map((id) => byId.get(id)).filter(Boolean).map((c) => ({ text: c.name, path: c.path })),
    })).filter((g) => g.items.length);
    if (!groups.length && ctx.components?.length) groups = [{ label: 'All components', items: ctx.components.map((c) => ({ text: c.name, path: c.path })) }];
    groups.unshift({ label: null, items: [{ text: 'Overview', path: '/components' }] });
  } else if (page.sidebar === 'docs') {
    const bySlug = new Map((ctx.docs || []).map((d) => [d.slug, d]));
    groups = (ctx.docGroups || []).map((g) => ({
      label: g.label,
      items: (g.items || []).map((s) => bySlug.get(s)).filter(Boolean).map((d) => ({ text: d.navTitle || d.title, path: d.path })),
    })).filter((g) => g.items.length);
  }
  if (!groups.length) return '';
  const label = page.sidebar === 'docs' ? 'Documentation' : 'Components';
  return html`<aside class="sidebar" id="sidebar" aria-label="${label}">
  <nav aria-label="${label} navigation">${groups.map((g) => html`<div class="sidebar__group">${g.label ? html`<h2 class="sidebar__h">${g.label}</h2>` : ''}<ul>${g.items.map((i) => html`<li><a href="${i.path}"${cur(i.path)}>${i.text}</a></li>`)}</ul></div>`)}</nav>
</aside>`;
}
