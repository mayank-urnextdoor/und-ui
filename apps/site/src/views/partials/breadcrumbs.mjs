import { html } from '../../lib/html.mjs';
export function breadcrumbs(page) {
  const b = page.breadcrumbs;
  if (!b || b.length < 1 || page.section === 'home') return '';
  const items = [{ name: 'Home', path: '/' }, ...b];
  return html`<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((c, i) => i === items.length - 1
    ? html`<li><span aria-current="page">${c.name}</span></li>`
    : html`<li><a href="${c.path}">${c.name}</a></li>`)}</ol></nav>`;
}

// "Updated 2 December 2026" line for docs/components pages. Use near the title.
export function updatedLine(page) {
  if (!page.updated) return '';
  const d = new Date(page.updated + 'T00:00:00Z');
  const text = isNaN(d) ? page.updated : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return html`<p class="updated">Updated <time datetime="${page.updated}">${text}</time></p>`;
}
