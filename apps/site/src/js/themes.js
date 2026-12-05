// /themes explorer: pick a theme tile to restyle the showcase, toggle its mode, use the theme on
// this site (same storage as the header menu) or open it in the playground.
const ex = document.querySelector('[data-th-explorer]');
if (ex) {
  const stage = ex.querySelector('[data-th-stage]');
  const base = ex.getAttribute('data-und-base') || '';
  const status = ex.querySelector('[data-th-status]');
  const current = ex.querySelector('[data-th-current]');
  const modeBtn = ex.querySelector('[data-th-mode]');
  const tryLink = ex.querySelector('[data-th-try]');
  const ID = /^[a-z0-9][a-z0-9-]{0,30}$/;
  const loaded = new Set(['ujala']);
  let theme = stage.getAttribute('data-und-theme');
  let name = current.textContent;

  const load = (id) => {
    if (loaded.has(id) || !ID.test(id)) return;
    loaded.add(id);
    if (document.querySelector(`link[href$="/themes/${id}.css"]`)) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = `${base}${id}.css`;
    document.head.append(l);
  };
  const isFrame = stage.hasAttribute('data-th-frame');
  const post = () => {
    if (!isFrame) return;
    const msg = { type: 'und-template', theme: stage.getAttribute('data-und-theme'), mode: stage.getAttribute('data-und-mode') };
    try { stage.contentWindow.postMessage(msg, location.origin); } catch { /* frame not ready */ }
  };
  if (isFrame) stage.addEventListener('load', post);
  const setMode = (dark) => {
    stage.setAttribute('data-und-mode', dark ? 'dark' : 'light');
    post();
    modeBtn?.setAttribute('aria-pressed', String(dark));
  };
  const pick = (b) => {
    theme = b.dataset.thPick;
    name = b.dataset.thName;
    if (!isFrame) load(theme);
    stage.setAttribute('data-und-theme', theme);
    post();
    if (b.dataset.thDark) setMode(true);
    current.textContent = name;
    tryLink.href = `/playground?theme=${theme}`;
    ex.querySelectorAll('[data-th-pick]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    status.textContent = `Showing ${name}`;
  };

  ex.addEventListener('click', (e) => {
    const b = e.target.closest('[data-th-pick]');
    if (b) pick(b);
  });
  modeBtn?.addEventListener('click', () => setMode(stage.getAttribute('data-und-mode') !== 'dark'));
  ex.querySelector('[data-th-use]')?.addEventListener('click', () => {
    try { localStorage.setItem('und-site-theme', theme); } catch { /* storage blocked */ }
    load(theme);
    document.documentElement.setAttribute('data-und-theme', theme);
    document.querySelectorAll('[data-theme-set]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.themeSet === theme)));
    status.textContent = `${name} is now the theme of this site. Change it any time from the palette button in the top bar.`;
  });
  // Deep link: /themes?theme=kesar
  const q = new URLSearchParams(location.search).get('theme');
  const b = q && ex.querySelector(`[data-th-pick="${CSS.escape(q)}"]`);
  if (b) pick(b);
}
