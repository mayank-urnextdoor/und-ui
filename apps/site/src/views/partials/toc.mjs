import { html } from '../../lib/html.mjs';
export function toc(page) {
  const t = (page.toc || []).filter((x) => x && x.id && x.text);
  if (t.length < 2) return '';
  return html`<aside class="toc" aria-label="On this page"><h2 class="toc__h">On this page</h2><ul>${t.map((x) => html`<li class="toc__l${x.level || 2}"><a href="#${x.id}">${x.text}</a></li>`)}</ul></aside>`;
}
