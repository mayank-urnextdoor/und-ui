import { html } from '../lib/html.mjs';

export async function pages() {
  const body = html`<div class="empty-page surface">
  <p class="code404" aria-hidden="true">404</p>
  <h1>Page not found</h1>
  <p class="lead">The page you asked for does not exist or has moved. Try search, or start from one of these.</p>
  <div class="actions">
    <a class="btn" href="/">Home</a>
    <a class="btn btn--ghost" href="/docs/getting-started">Getting started</a>
    <a class="btn btn--ghost" href="/components">Components</a>
    <button type="button" class="btn btn--ghost js-only" data-search-open>Search <kbd aria-hidden="true">/</kbd></button>
  </div>
</div>`;
  return [{
    path: '/404',
    file: '404.html',
    title: 'Page not found',
    description: 'This page does not exist on the UND UI site. Use search or go to the home page, the getting started guide or the component list.',
    section: 'error',
    robots: 'noindex, follow',
    sidebar: null,
    breadcrumbs: [],
    body,
    markdown: '',
  }];
}
