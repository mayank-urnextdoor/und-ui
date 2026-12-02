import { html } from '../../lib/html.mjs';
import { brandMark } from './icons.mjs';

export function footer(ctx) {
  const { site, und } = ctx;
  const col = (title, links) => html`<div class="footer__col"><h2 class="footer__h">${title}</h2><ul>${links.map(([l, h, ext]) => html`<li><a href="${h}"${ext ? html` rel="noopener"` : ''}>${l}</a></li>`)}</ul></div>`;
  return html`<footer class="site-footer">
  <div class="container footer__grid">
    <div class="footer__brand">
      <a class="brand" href="/" aria-label="${site.brand} home">${brandMark}<span class="brand__name">UND <span>UI</span></span></a>
      <p>${site.tagline}. Open source, ${site.license} licensed, v${und?.version ?? ''} (experimental).</p>
    </div>
    ${col('Learn', [['Getting started', '/docs/getting-started'], ['Components', '/components'], ['Themes', '/themes'], ['Playground', '/playground'], ['Changelog', '/changelog']])}
    ${col('Build with it', [['GitHub', site.repoUrl, 1], ['npm', site.npmOrgUrl, 1], ['pub.dev', site.pubDevUrl, 1], ['llms.txt', '/llms.txt'], ['Sitemap', '/sitemap.xml']])}
    ${col('Ur Next Door', [['About', site.apexLinks.about, 1], ['Contact', site.apexLinks.contact, 1], ['Privacy', site.apexLinks.privacy, 1], ['Terms', site.apexLinks.terms, 1], ['Free tools', site.apexLinks.tools, 1]])}
  </div>
  <div class="container footer__base"><p>Built with UND UI itself. No cookies, no tracking.</p><p>${site.license} licence. Made by <a href="${site.apexUrl}" rel="noopener">${site.org.name}</a>.</p></div>
</footer>`;
}
