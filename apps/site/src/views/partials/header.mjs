import { html } from '../../lib/html.mjs';
import { icons, brandMark } from './icons.mjs';

export const THEMES = [
  ['ujala', 'Ujala'],
  ['kesar', 'Kesar'],
  ['neem', 'Neem'],
  ['mitti', 'Mitti'],
  ['raat', 'Raat'],
  ['sutra', 'Sutra'],
];

const isActive = (page, href) => page.path === href || (href !== '/' && (page.path || '').startsWith(href + '/'));

export function themePanel() {
  return html`<div class="theme-panel" id="theme-panel" role="group" aria-label="Appearance" hidden>
    <p class="theme-panel__h" id="tp-theme">Theme</p>
    <div class="theme-panel__themes" role="group" aria-labelledby="tp-theme">${THEMES.map(([id, name]) => html`<button type="button" class="theme-opt" data-theme-set="${id}" aria-pressed="false"><span class="sw sw-${id}" aria-hidden="true"></span>${name}</button>`)}</div>
    <p class="theme-panel__h" id="tp-mode">Mode</p>
    <div class="theme-panel__modes" role="group" aria-labelledby="tp-mode">${[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([id, name]) => html`<button type="button" class="mode-opt" data-mode-set="${id}" aria-pressed="false">${name}</button>`)}</div>
  </div>`;
}

export function header(ctx, page) {
  const { site } = ctx;
  return html`<header class="site-header">
  <div class="site-header__inner">
    <a class="brand" href="/" aria-label="${site.brand} home">${brandMark}<span class="brand__name">UND <span>UI</span></span></a>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      ${site.nav.map((n) => html`<a href="${n.href}"${isActive(page, n.href) ? html` aria-current="page"` : ''}>${n.label}</a>`)}
    </nav>
    <div class="site-header__actions">
      <button type="button" class="search-btn js-only" data-search-open aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K">${icons.search}<span class="search-btn__t">Search</span><kbd aria-hidden="true">Ctrl K</kbd></button>
      <div class="theme-wrap js-only">
        <button type="button" class="icon-btn" id="theme-btn" data-theme-toggle aria-label="Theme and appearance" aria-expanded="false" aria-controls="theme-panel" title="Theme">${icons.moon}</button>
        ${themePanel()}
      </div>
      <a class="icon-btn" href="${site.repoUrl}" aria-label="UND UI on GitHub" rel="noopener">${icons.github}</a>
      <a class="cta" href="/docs/getting-started">Get started</a>
      <button type="button" class="icon-btn nav-toggle js-only" data-nav-toggle aria-label="Menu" aria-expanded="false" aria-controls="site-nav">${icons.menu}</button>
    </div>
  </div>
</header>`;
}
