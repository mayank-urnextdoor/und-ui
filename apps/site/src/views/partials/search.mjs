import { html } from '../../lib/html.mjs';
import { icons } from './icons.mjs';
// Plain accessible <dialog>; site.js fills the list from /search-index.json on first open.
export function searchDialog() {
  return html`<dialog class="search" id="search-dialog" aria-label="Search the site">
  <form method="dialog" class="search__box" role="search">
    <span class="search__ico">${icons.search}</span>
    <input class="search__input" id="search-input" type="search" placeholder="Search components, docs, themes" autocomplete="off" spellcheck="false" aria-label="Search" aria-controls="search-results" aria-autocomplete="list">
    <button class="search__close" value="cancel" aria-label="Close search">Esc</button>
  </form>
  <ul class="search__results" id="search-results" aria-label="Results"></ul>
  <p class="search__hint" id="search-hint" aria-live="polite">Type to search. Arrow keys move, Enter opens.</p>
</dialog>`;
}
