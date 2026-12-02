// Themes page: drives the live preview. Buttons carry data-preview-set="kind:value".
const ATTR = { theme: 'data-und-theme', mode: 'data-und-mode', contrast: 'data-und-contrast', density: 'data-und-density' };
const THEME_NAME = /^[a-z][a-z0-9-]*$/;

const panel = document.querySelector('[data-theme-panel]');
const preview = panel && panel.querySelector('[data-theme-preview]');

if (panel && preview) {
  const base = panel.getAttribute('data-und-base') || '';
  const loaded = new Set();

  const loadTheme = (name) => {
    if (name === 'ujala' || loaded.has(name) || !THEME_NAME.test(name)) return;
    loaded.add(name);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${base}${name}.css`;
    document.head.append(link);
  };

  const sync = () => {
    for (const b of document.querySelectorAll('[data-preview-set]')) {
      const [kind, value] = b.getAttribute('data-preview-set').split(':');
      const current = preview.getAttribute(ATTR[kind]);
      b.setAttribute('aria-pressed', String(current === value));
    }
  };

  const apply = (kind, value) => {
    if (!ATTR[kind]) return;
    if (kind === 'theme') loadTheme(value);
    preview.setAttribute(ATTR[kind], value);
    sync();
  };

  for (const el of panel.querySelectorAll('[data-theme-controls], [data-theme-scroll]')) el.hidden = false;
  for (const el of document.querySelectorAll('[data-theme-scroll]')) el.hidden = false;

  document.addEventListener('click', (event) => {
    const b = event.target instanceof Element ? event.target.closest('[data-preview-set]') : null;
    if (!b) return;
    const [kind, value] = b.getAttribute('data-preview-set').split(':');
    apply(kind, value);
    if (b.hasAttribute('data-theme-scroll')) {
      panel.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  });

  sync();
}
