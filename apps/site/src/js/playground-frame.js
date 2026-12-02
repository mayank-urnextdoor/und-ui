// Runs inside the sandboxed preview frame (opaque origin). Receives markup from the parent,
// sanitises it and swaps it into the page with DOM nodes (never innerHTML of raw input).
import { sanitizeTree } from './playground-sanitize.js';

const THEME = /^[a-z][a-z0-9-]{0,30}$/;
const MODES = new Set(['light', 'dark', 'system']);
const root = document.querySelector('[data-frame-root]');
const html = document.documentElement;
const loaded = new Set();

function loadTheme(name) {
  if (name === 'ujala' || loaded.has(name)) return;
  loaded.add(name);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `${html.getAttribute('data-und-base')}/tokens/css/themes/${name}.css`;
  document.head.append(link);
}

function render(data) {
  const theme = THEME.test(String(data.theme)) ? String(data.theme) : 'ujala';
  const mode = MODES.has(data.mode) ? data.mode : 'light';
  loadTheme(theme);
  html.setAttribute('data-und-theme', theme);
  html.setAttribute('data-und-mode', mode);

  const doc = new DOMParser().parseFromString(String(data.html ?? '').slice(0, 200000), 'text/html');
  const removed = sanitizeTree(doc.body);
  const nodes = Array.from(doc.body.childNodes, (n) => document.importNode(n, true));
  root.replaceChildren(...nodes);
  parent.postMessage({ type: 'und-playground-result', removed }, '*');
}

addEventListener('message', (event) => {
  if (event.source !== parent) return;
  // The frame has an opaque origin, but its URL origin is the site: the parent must match it.
  if (location.origin !== 'null' && event.origin !== location.origin) return;
  const data = event.data;
  if (!data || typeof data !== 'object' || data.type !== 'und-playground') return;
  render(data);
});

// Previewed forms never leave the frame.
addEventListener('submit', (event) => event.preventDefault(), true);
// Links never navigate the frame away.
addEventListener('click', (event) => {
  const a = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (a && !a.getAttribute('href').startsWith('#')) event.preventDefault();
}, true);

parent.postMessage({ type: 'und-playground-ready' }, '*');
