// renderPage(ctx, page) -> full HTML document string. See ARCHITECTURE.md (page contract).
//
// PREPAINT_JS is the only inline executable script. It is a static string (so its CSP hash
// never changes with the library version): the versioned library path is read from the
// data-und-base attribute that renderPage puts on <html>.

import { html, raw, jsonScript } from '../lib/html.mjs';
import { headMeta, pageJsonLd } from '../lib/seo.mjs';
import { header } from './partials/header.mjs';
import { footer } from './partials/footer.mjs';
import { sidebar } from './partials/sidebar.mjs';
import { toc } from './partials/toc.mjs';
import { breadcrumbs, updatedLine as updated } from './partials/breadcrumbs.mjs';
import { searchDialog } from './partials/search.mjs';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

export const PREPAINT_JS = `(function(){try{var d=document.documentElement;d.classList.add('js');var s=localStorage,t=s.getItem('und-site-theme'),m=s.getItem('und-site-mode');if(m==='light'||m==='dark'||m==='system')d.setAttribute('data-und-mode',m);if(t&&t!=='nabh'&&/^[a-z0-9][a-z0-9-]{0,30}$/.test(t)){d.setAttribute('data-und-theme',t);var l=document.createElement('link');l.rel='stylesheet';l.href=d.getAttribute('data-und-base')+'/tokens/css/themes/'+t+'.css';document.head.appendChild(l)}}catch(e){}})();`;

export const updatedLine = updated;

let interLatin;
function interFile(ctx) {
  if (interLatin !== undefined) return interLatin;
  try {
    interLatin = readdirSync(join(ctx.root, '.cache/und-ui/fonts/files')).find((f) => /^inter-latin\.woff2$/.test(f)) || null;
  } catch {
    interLatin = null;
  }
  return interLatin;
}

export async function renderPage(ctx, page) {
  const bare = page.bare === true;
  const font = interFile(ctx);
  const autoload = page.und?.autoload !== false;
  const graph = { '@context': 'https://schema.org', '@graph': pageJsonLd(ctx, page) };
  const base = `/und/${ctx.und.version}`;
  // Elements from packages outside the core CDN build (the autoloader does not know them):
  // load their bundle only on pages that use them.
  const bodyText = String(page.body ?? '');
  const extraScripts = [
    ['<und-chart', ctx.und.files?.charts],
    ['<und-rich-text-editor', ctx.und.files?.richtext],
  ].filter(([tag, file]) => file && bodyText.includes(tag)).map(([, file]) => ctx.undUrl(file));
  // Named icons in site examples get their drawings from the shared template icon table (Lucide).
  const iconTable = (ctx.templateShared?.js || []).find((f) => /[\\/]_icons\.js$/.test(f));
  if (!bare && iconTable && /<und-icon[^>]*\sname=/.test(bodyText)) extraScripts.push(ctx.assets.publish(iconTable, 'tpl'));

  const head = html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${headMeta(ctx, page)}${font ? html`<link rel="preload" href="${ctx.undUrl('fonts/files/' + font)}" as="font" type="font/woff2" crossorigin>
` : ''}<link rel="stylesheet" href="${ctx.undUrl('fonts/css/inter.css')}">
<link rel="stylesheet" href="${ctx.undUrl('tokens/css/base.css')}">
<link rel="stylesheet" href="${ctx.undUrl('css/undefined.css')}">
<link rel="stylesheet" href="${ctx.assets.css()}">
<script>${raw(PREPAINT_JS)}</script>
<script type="application/ld+json">${jsonScript(graph)}</script>
${autoload ? html`<script type="module" src="${ctx.undUrl('core/cdn/autoloader.js')}"></script>
` : ''}${bare ? '' : html`<script type="module" src="${ctx.assets.js('site.js')}"></script>
`}${[...extraScripts, ...(page.scripts || [])].map((s) => html`<script type="module" src="${s}"></script>
`)}</head>`;

  let inner;
  if (bare) {
    inner = html`<main id="main" tabindex="-1">${page.body}</main>`;
  } else {
    const side = page.sidebar ? sidebar(ctx, page) : '';
    const rail = page.sidebar ? toc(page) : '';
    const crumbs = page.breadcrumbs && page.breadcrumbs.length > 1 ? breadcrumbs(page) : '';
    const main = html`<main id="main" tabindex="-1">${crumbs}${page.body}</main>`;
    const navToggle = side ? html`<button type="button" class="side-toggle js-only" data-side-toggle aria-expanded="false" aria-controls="sidebar">Browse ${page.sidebar === 'docs' ? 'documentation' : 'components'}</button>` : '';
    inner = html`<a class="skip" href="#main">Skip to content</a>
${header(ctx, page)}
${side
      ? html`<div class="shell shell--${page.sidebar}${rail ? ' shell--toc' : ''}">${navToggle}${side}<div class="shell__main surface">${main}</div>${rail}</div>`
      : html`<div class="shell shell--wide">${main}</div>`}
${footer(ctx)}
${searchDialog()}`;
  }

  return `<!doctype html>
<html lang="en" data-und-theme="nabh" data-und-mode="system" data-und-base="${base}">
${head}
<body class="${bare ? 'is-bare' : 'is-site'} section-${page.section || 'page'}">
${inner}
</body>
</html>
`;
}
