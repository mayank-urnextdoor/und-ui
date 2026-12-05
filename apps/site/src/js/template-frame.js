// Runs inside /templates/<slug>/frame. Theme and mode come from ?theme=&mode= or from a
// same-origin message sent by the template viewer. Links and forms stay inside the preview.
const THEME_ID = /^[a-z0-9][a-z0-9-]{0,30}$/;
const MODES = new Set(['light', 'dark']);
const doc = document.documentElement;

function apply(theme, mode) {
  const t = THEME_ID.test(theme || '') ? theme : 'ujala';
  const m = MODES.has(mode) ? mode : 'light';
  if (t !== 'ujala' && !document.querySelector(`link[data-theme-file="${t}"]`)) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = `${doc.getAttribute('data-und-base')}/tokens/css/themes/${t}.css`;
    l.dataset.themeFile = t;
    document.head.append(l);
  }
  doc.setAttribute('data-und-theme', t);
  doc.setAttribute('data-und-mode', m);
}

const q = new URLSearchParams(location.search);
apply(q.get('theme'), q.get('mode'));
if (q.has('thumb')) doc.classList.add('is-thumb');

addEventListener('message', (e) => {
  if (e.origin !== location.origin || e.source !== parent) return;
  const d = e.data;
  if (d && typeof d === 'object' && d.type === 'und-template') apply(d.theme, d.mode);
});
addEventListener('submit', (e) => e.preventDefault(), true);
addEventListener('click', (e) => {
  const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
  if (a && !a.getAttribute('href').startsWith('#') && window !== top) e.preventDefault();
}, true);
