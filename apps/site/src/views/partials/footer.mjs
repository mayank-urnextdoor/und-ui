// Footer in the Astryx docsite layout: wordmark left, one centred link row, links out right,
// then a thin base line with the publisher, legal links and the licence.
import { html } from '../../lib/html.mjs';
import { brandMark, icons } from './icons.mjs';

export function footer(ctx) {
  const { site, und } = ctx;
  const links = site.footerNav || site.nav;
  return html`<footer class="site-footer">
  <div class="footer__inner">
    <div class="footer__row">
      <a class="footer__brand brand" href="/" aria-label="${site.brand} home">${brandMark}<span class="brand__name">UND UI</span></a>
      <nav class="footer__nav" aria-label="Footer">
        <ul>${links.map((l) => html`<li><a href="${l.href}">${l.label}</a></li>`)}<li><a href="/llms.txt">llms.txt</a></li></ul>
      </nav>
      <ul class="footer__social">
        <li><a class="icon-btn" href="${site.repoUrl}" rel="noopener" aria-label="UND UI on GitHub" title="GitHub">${icons.github}</a></li>
        <li><a class="footer__pkg" href="${site.npmOrgUrl}" rel="noopener">npm</a></li>
        <li><a class="footer__pkg" href="${site.pubDevUrl}" rel="noopener">pub.dev</a></li>
      </ul>
    </div>
    <div class="footer__base">
      <p>Made by <a href="${site.apexUrl}" rel="noopener">${site.org.name}</a>. Built with UND UI ${und?.version ?? ''}. No cookies, no tracking.</p>
      <p class="footer__legal"><a href="${site.apexLinks.privacy}" rel="noopener">Privacy</a><a href="${site.apexLinks.terms}" rel="noopener">Terms</a><a href="${site.apexLinks.contact}" rel="noopener">Contact</a></p>
      <p>${site.license} licence</p>
    </div>
  </div>
</footer>`;
}
