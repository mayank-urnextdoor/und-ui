// Site chrome: theme/mode, mobile nav, copy buttons, TOC highlight, search. No innerHTML.
const root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked: keep the in-page state only */ } },
};
// Any theme id the tokens package ships (the build lists them in the theme menu).
const THEME_ID = /^[a-z0-9][a-z0-9-]{0,30}$/;
const MODES = ['system', 'light', 'dark'];
root.classList.add('js');

// ---- theme + mode ----
function applyTheme(t) {
  if (!THEME_ID.test(t || '')) t = 'ujala';
  root.setAttribute('data-und-theme', t);
  if (t !== 'ujala' && !$(`link[href$="/themes/${t}.css"]`)) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = `${root.dataset.undBase}/tokens/css/themes/${t}.css`;
    document.head.append(l);
  }
  syncPressed();
}
function applyMode(m) {
  if (!MODES.includes(m)) m = 'system';
  root.setAttribute('data-und-mode', m);
  syncPressed();
}
function syncPressed() {
  const t = root.getAttribute('data-und-theme'), m = root.getAttribute('data-und-mode');
  $$('[data-theme-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)));
  $$('[data-mode-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modeSet === m)));
}
syncPressed();
// One-click dark mode toggle (the panel still offers System / Light / Dark).
const isDark = () => {
  const m = root.getAttribute('data-und-mode');
  return m === 'dark' || ((!m || m === 'system') && matchMedia('(prefers-color-scheme: dark)').matches);
};
$$('[data-mode-toggle]').forEach((b) => {
  const sync = () => b.setAttribute('aria-pressed', String(isDark()));
  sync();
  b.addEventListener('click', () => {
    const m = isDark() ? 'light' : 'dark';
    applyMode(m);
    store.set('und-site-mode', m);
    sync();
  });
});
const panel = $('#theme-panel'), tbtn = $('[data-theme-toggle]');
function togglePanel(open) {
  if (!panel) return;
  panel.hidden = !open;
  tbtn.setAttribute('aria-expanded', String(open));
}
tbtn?.addEventListener('click', () => togglePanel(panel.hidden));
panel?.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.themeSet) { store.set('und-site-theme', b.dataset.themeSet); applyTheme(b.dataset.themeSet); }
  if (b.dataset.modeSet) { store.set('und-site-mode', b.dataset.modeSet); applyMode(b.dataset.modeSet); }
});
document.addEventListener('click', (e) => { if (panel && !panel.hidden && !e.target.closest('.theme-wrap')) togglePanel(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel && !panel.hidden) { togglePanel(false); tbtn.focus(); } });

// ---- mobile nav + sidebar drawer ----
function toggler(btn, target) {
  if (!btn || !target) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    target.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { btn.setAttribute('aria-expanded', 'false'); target.classList.remove('is-open'); btn.focus(); }
  });
}
toggler($('[data-nav-toggle]'), $('#site-nav'));
toggler($('[data-side-toggle]'), $('#sidebar'));

// ---- copy buttons ----
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const text = $('code', b.closest('.code'))?.textContent ?? '';
  try { await navigator.clipboard.writeText(text); } catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'sr-only';
    document.body.append(ta); ta.select();
    try { document.execCommand('copy'); } catch { /* nothing to copy with */ }
    ta.remove();
  }
  const old = b.textContent;
  b.textContent = 'Copied';
  b.classList.add('is-done');
  setTimeout(() => { b.textContent = old; b.classList.remove('is-done'); }, 1600);
});

// ---- TOC active section ----
const links = $$('.toc a[href^="#"]');
if (links.length && 'IntersectionObserver' in window) {
  const map = new Map();
  for (const a of links) { const h = document.getElementById(decodeURIComponent(a.hash.slice(1))); if (h) map.set(h, a); }
  const set = (a) => { links.forEach((x) => x.removeAttribute('aria-current')); a?.setAttribute('aria-current', 'true'); };
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) set(map.get(en.target));
  }, { rootMargin: '-72px 0px -70% 0px' });
  map.forEach((_, h) => io.observe(h));
}

// ---- search ----
const dlg = $('#search-dialog');
if (dlg && typeof dlg.showModal === 'function') {
  const input = $('#search-input'), list = $('#search-results'), hint = $('#search-hint');
  let data = null, items = [], sel = -1, opener = null;
  const load = () => data || (data = fetch('/search-index.json').then((r) => r.json()).catch(() => []));
  const render = () => {
    list.replaceChildren();
    items.forEach((it, i) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = it.path; a.id = `sr-${i}`; a.setAttribute('role', 'option');
      const t = document.createElement('span'); t.className = 'search__t';
      t.append(it.title);
      if (it.section) { const s = document.createElement('span'); s.className = 'search__s'; s.textContent = it.section; t.append(s); }
      const d = document.createElement('span'); d.className = 'search__d'; d.textContent = it.description;
      a.append(t, d); li.append(a); list.append(li);
    });
    setSel(items.length ? 0 : -1);
    hint.textContent = input.value && !items.length ? 'No results. Try another word.' : items.length ? `${items.length} result${items.length > 1 ? 's' : ''}` : 'Type to search. Arrow keys move, Enter opens.';
  };
  const setSel = (i) => {
    sel = i;
    $$('a', list).forEach((a, k) => a.setAttribute('aria-selected', String(k === i)));
    if (i >= 0) { input.setAttribute('aria-activedescendant', `sr-${i}`); $(`#sr-${i}`)?.scrollIntoView({ block: 'nearest' }); }
    else input.removeAttribute('aria-activedescendant');
  };
  const filter = async () => {
    const all = await load();
    const q = input.value.trim().toLowerCase();
    if (!q) { items = all.filter((x) => x.section === 'docs' || x.section === 'components' || x.path === '/').slice(0, 8); return render(); }
    const words = q.split(/\s+/);
    items = all.map((x) => {
      const t = x.title.toLowerCase(), d = (x.description || '').toLowerCase(), p = x.path.toLowerCase();
      let s = 0;
      for (const w of words) {
        if (t === w) s += 10; else if (t.startsWith(w)) s += 6; else if (t.includes(w)) s += 4; else if (p.includes(w)) s += 2; else if (d.includes(w)) s += 1; else return null;
      }
      return { ...x, s };
    }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 12);
    render();
  };
  const open = () => {
    if (dlg.open) return;
    opener = document.activeElement;
    dlg.showModal(); input.value = ''; filter(); input.focus();
  };
  input.setAttribute('role', 'combobox'); input.setAttribute('aria-expanded', 'true');
  list.setAttribute('role', 'listbox');
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (items.length) setSel((sel + 1) % items.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (items.length) setSel((sel - 1 + items.length) % items.length); }
    else if (e.key === 'Enter') { e.preventDefault(); if (items[sel]) location.href = items[sel].path; }
  });
  list.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { opener?.focus?.(); });
  $$('[data-search-open]').forEach((b) => b.addEventListener('click', open));
  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); open(); }
    else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open(); }
  });
  load();
}
