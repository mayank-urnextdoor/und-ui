// Top bar, laid out like the Astryx docsite: brand left, primary nav centred, icon actions and
// an ink "Get started" pill right. Below 900px the nav folds into the menu button.
import { html } from '../../lib/html.mjs';
import { icons, brandMark } from './icons.mjs';

const isActive = (page, item) => {
  const p = page.path || '';
  const base = item.match || item.href;
  return p === item.href || p === base || (base !== '/' && p.startsWith(base + '/'));
};

export function themePanel(ctx) {
  const themes = ctx.themes || [{ id: 'ujala', name: 'Ujala' }];
  return html`<div class="theme-panel" id="theme-panel" role="group" aria-label="Appearance" hidden>
    <p class="theme-panel__h" id="tp-theme">Site theme</p>
    <div class="theme-panel__themes" role="group" aria-labelledby="tp-theme">${themes.map((t) => html`<button type="button" class="theme-opt" data-theme-set="${t.id}" aria-pressed="false"><span class="sw sw-${t.id}" aria-hidden="true"></span>${t.name}</button>`)}</div>
    <p class="theme-panel__h" id="tp-mode">Mode</p>
    <div class="theme-panel__modes" role="group" aria-labelledby="tp-mode">${[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([id, name]) => html`<button type="button" class="mode-opt" data-mode-set="${id}" aria-pressed="false">${name}</button>`)}</div>
    <p class="theme-panel__more"><a href="/themes">Browse themes</a> · <a href="/themes/builder">Build your own</a></p>
  </div>`;
}

export function header(ctx, page) {
  const { site } = ctx;
  return html`<header class="site-header">
  <div class="site-header__inner">
    <a class="brand" href="/" aria-label="${site.brand} home">${brandMark}<span class="brand__name">UND UI</span></a>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      ${site.nav.map((n) => html`<a href="${n.href}"${isActive(page, n) ? html` aria-current="page"` : ''}>${n.label}</a>`)}
      <a class="site-nav__extra" href="/blog"${isActive(page, { href: '/blog' }) ? html` aria-current="page"` : ''}>Blog</a>
      <a class="site-nav__extra" href="/community"${isActive(page, { href: '/community' }) ? html` aria-current="page"` : ''}>Community</a>
    </nav>
    <div class="site-header__actions">
      <button type="button" class="icon-btn js-only" data-search-open aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" aria-label="Search (Ctrl K)" title="Search (Ctrl K)">${icons.search}</button>
      <button type="button" class="icon-btn js-only" data-mode-toggle aria-label="Dark mode" aria-pressed="false" title="Toggle dark mode"><span class="mode-ico mode-ico--moon">${icons.moon}</span><span class="mode-ico mode-ico--sun">${icons.sun}</span></button>
      <div class="theme-wrap js-only">
        <button type="button" class="icon-btn" id="theme-btn" data-theme-toggle aria-label="Site theme" aria-expanded="false" aria-controls="theme-panel" title="Site theme">${icons.palette}</button>
        ${themePanel(ctx)}
      </div>
      <a class="icon-btn" href="${site.repoUrl}" aria-label="UND UI on GitHub" title="GitHub" rel="noopener">${icons.github}</a>
      <a class="cta" href="/docs/getting-started">Get started</a>
      <button type="button" class="icon-btn nav-toggle js-only" data-nav-toggle aria-label="Menu" aria-expanded="false" aria-controls="site-nav">${icons.menu}</button>
    </div>
  </div>
</header>`;
}
