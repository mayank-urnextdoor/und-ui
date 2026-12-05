// /templates gallery (search + category chips) and /templates/<slug> viewer (width, mode, theme, copy).
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const THEME_ID = /^[a-z0-9][a-z0-9-]{0,30}$/;

// ---- gallery ----
const tools = $('[data-tpl-tools]');
if (tools) {
  tools.hidden = false;
  const q = $('[data-tpl-q]', tools), status = $('[data-tpl-status]', tools), empty = $('[data-tpl-empty]');
  let cat = '';
  const run = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const sec of $$('[data-tpl-section]')) {
      let n = 0;
      for (const c of $$('[data-tpl-card]', sec)) {
        const hit = (!cat || c.dataset.cat === cat) && words.every((w) => c.dataset.name.includes(w));
        c.hidden = !hit;
        if (hit) n++;
      }
      sec.hidden = n === 0;
      shown += n;
    }
    if (empty) empty.hidden = shown > 0;
    status.textContent = `${shown} template${shown === 1 ? '' : 's'} shown`;
  };
  q.addEventListener('input', run);
  tools.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tpl-cat]');
    if (!b) return;
    cat = b.dataset.tplCat;
    $$('[data-tpl-cat]', tools).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    run();
  });
}

// ---- viewer ----
const view = $('[data-tpl-view]');
if (view) {
  const frame = $('[data-tpl-frame]', view), wrap = $('[data-tpl-frame-wrap]', view), status = $('[data-tpl-status]', view);
  const themeSel = $('[data-tpl-theme]', view), modeBtn = $('[data-tpl-mode]', view), open = $('[data-tpl-open]', view);
  const base = frame.getAttribute('src');
  const params = new URLSearchParams(location.search);
  const state = { theme: 'ujala', mode: 'light' };
  if (THEME_ID.test(params.get('theme') || '') && [...themeSel.options].some((o) => o.value === params.get('theme'))) state.theme = params.get('theme');
  if (params.get('mode') === 'dark') state.mode = 'dark';
  const url = () => `${base}?theme=${state.theme}&mode=${state.mode}`;
  const sync = (reload) => {
    themeSel.value = state.theme;
    modeBtn.setAttribute('aria-pressed', String(state.mode === 'dark'));
    open.href = url();
    // Same origin: restyle the frame in place; fall back to reloading it.
    let done = false;
    if (!reload) {
      try { frame.contentWindow.postMessage({ type: 'und-template', theme: state.theme, mode: state.mode }, location.origin); done = true; } catch { done = false; }
    }
    if (!done) frame.src = url();
    const q = new URLSearchParams(location.search);
    q.set('theme', state.theme); q.set('mode', state.mode);
    history.replaceState(null, '', `${location.pathname}?${q}`);
  };
  themeSel.addEventListener('change', () => { state.theme = themeSel.value; sync(); status.textContent = `Theme: ${themeSel.selectedOptions[0].textContent}`; });
  modeBtn.addEventListener('click', () => { state.mode = state.mode === 'dark' ? 'light' : 'dark'; sync(); status.textContent = `${state.mode === 'dark' ? 'Dark' : 'Light'} preview`; });
  view.addEventListener('click', (e) => {
    const w = e.target.closest('[data-tpl-width]');
    if (!w) return;
    wrap.dataset.width = w.dataset.tplWidth;
    $$('[data-tpl-width]', view).forEach((x) => x.setAttribute('aria-pressed', String(x === w)));
    status.textContent = w.getAttribute('aria-label');
  });
  $('[data-tpl-copy]', view)?.addEventListener('click', async (e) => {
    const b = e.currentTarget, label = $('span', b);
    const code = JSON.parse($('#tpl-bundle')?.textContent || '{}').code || '';
    let ok = true;
    try { await navigator.clipboard.writeText(code); } catch { ok = false; }
    label.textContent = ok ? 'Copied' : 'Copy failed';
    status.textContent = ok ? 'Template code copied to the clipboard.' : 'Could not copy. Use the code blocks below.';
    setTimeout(() => { label.textContent = 'Copy code'; }, 1600);
  });
  if (state.theme !== 'ujala' || state.mode !== 'light') sync(true); else open.href = url();
}
