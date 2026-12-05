// /sandbox: apply theme, mode, contrast, density and direction to the stage; filter by name.
const stage = document.querySelector('[data-sb-stage]');
const bar = document.querySelector('[data-sb-bar]');
if (stage && bar) {
  const ATTR = { theme: 'data-und-theme', mode: 'data-und-mode', contrast: 'data-und-contrast', density: 'data-und-density', dir: 'dir' };
  const ID = /^[a-z0-9][a-z0-9-]{0,30}$/;
  const base = document.documentElement.getAttribute('data-und-base');
  bar.addEventListener('change', (e) => {
    const k = e.target.dataset.sb;
    if (!ATTR[k]) return;
    const v = e.target.value;
    if (k === 'theme' && ID.test(v) && v !== 'ujala' && !document.querySelector(`link[href$="/themes/${v}.css"]`)) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = `${base}/tokens/css/themes/${v}.css`;
      document.head.append(l);
    }
    if (v) stage.setAttribute(ATTR[k], v); else stage.removeAttribute(ATTR[k]);
  });
  const q = bar.querySelector('[data-sb-q]');
  q.addEventListener('input', () => {
    const w = q.value.trim().toLowerCase();
    for (const cat of document.querySelectorAll('[data-sb-cat]')) {
      let n = 0;
      for (const it of cat.querySelectorAll('[data-sb-item]')) { it.hidden = !!w && !it.dataset.name.includes(w); if (!it.hidden) n++; }
      cat.hidden = n === 0;
    }
  });
}
