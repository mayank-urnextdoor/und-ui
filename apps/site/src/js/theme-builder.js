// /themes/builder. Runs generateTheme() from @und-ui/tokens/generate (bundled by the site build) on
// the form values and applies the result to the preview with a constructable stylesheet (CSSOM,
// allowed by the strict CSP; no <style> injection, no innerHTML).
const tb = document.querySelector('[data-tb]');
const HEX = /^#?[0-9a-f]{6}$/i;
const hex = (v) => (HEX.test(v.trim()) ? `#${v.trim().replace(/^#/, '').toLowerCase()}` : null);
// Roles shown as swatches (only the ones the generator returns are drawn).
const KEY_ROLES = ['bg-canvas', 'bg-surface', 'bg-muted', 'border-default', 'fg-default', 'fg-muted', 'accent-bg', 'accent-solid', 'accent-fg', 'success-solid', 'warning-solid', 'danger-solid'];

if (tb) {
  const $ = (s) => tb.querySelector(s);
  const form = $('[data-tb-form]'), stage = $('[data-tb-stage]'), status = $('[data-tb-status]'), note = $('[data-tb-engine]');
  const pairs = [[$('#tb-accent-picker'), $('#tb-accent')], [$('#tb-neutral-picker'), $('#tb-neutral')]];
  const sheet = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  let generateTheme = null, last = null, timer = 0;

  tb.querySelectorAll('[data-sw]').forEach((el) => el.style.setProperty('background', el.dataset.sw));

  const read = () => {
    const d = new FormData(form);
    let name = String(d.get('name') || '').trim().toLowerCase();
    if (!/^[a-z][a-z0-9-]{0,30}$/.test(name)) name = 'mybrand';
    const seed = { name, accent: hex(String(d.get('accent') || '')) || '#0b7a75', radius: Number(d.get('radius')) };
    const neutral = hex(String(d.get('neutral') || ''));
    if (neutral) seed.neutral = neutral;
    const font = String(d.get('typeface') || '');
    if (font) seed.fonts = { body: font, heading: font, display: font };
    return seed;
  };

  const swatch = (role, c) => {
    const li = document.createElement('li');
    li.className = 'tb-scale__step';
    li.style.setProperty('background', c);
    li.title = `${role}: ${c}`;
    const s = document.createElement('span');
    s.className = 'sr-only';
    s.textContent = `${role} ${c}`;
    li.append(s);
    return li;
  };

  const render = () => {
    const seed = read();
    let out;
    try { out = generateTheme(seed); } catch (e) { status.textContent = `Could not build the theme: ${e.message}`; return; }
    last = { seed, out };
    sheet.replaceSync(out.css);
    stage.setAttribute('data-und-theme', seed.name);
    form.elements.radiusOut.value = `${seed.radius} px`;
    const mode = stage.getAttribute('data-und-mode') === 'dark' ? 'dark' : 'light';
    const colors = out.colors || {};
    const keys = Object.keys(colors);
    const roles = KEY_ROLES.map((r) => keys.find((k) => k.replace(/\./g, '-').endsWith(r))).filter(Boolean);
    $('[data-tb-scale]').replaceChildren(...roles.map((k) => swatch(k, colors[k][mode])));
    const fails = out.failures || [];
    const report = $('[data-tb-report]');
    const item = (cls, text) => { const li = document.createElement('li'); li.className = cls; li.textContent = text; return li; };
    report.replaceChildren(...(fails.length ? fails.map((f) => item('is-fail', `Fails AA: ${f}`)) : [item('is-pass', 'Every text and control pair meets WCAG 2.2 AA in light and dark.')]));
    const code = $('[data-tb-code] code');
    if (code) code.textContent = out.css;
    const title = $('[data-tb-code] .code__title');
    if (title) title.textContent = `${seed.name}.css`;
    $('[data-tb-name]').textContent = seed.name;
  };
  const schedule = () => { clearTimeout(timer); timer = setTimeout(render, 80); };

  form.addEventListener('input', (e) => {
    for (const [picker, text] of pairs) {
      if (e.target === picker) text.value = picker.value;
      if (e.target === text && hex(text.value)) picker.value = hex(text.value);
    }
    if (generateTheme) schedule();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  tb.addEventListener('click', (e) => {
    const p = e.target.closest('[data-tb-preset]');
    if (p && generateTheme) { pairs[0][0].value = pairs[0][1].value = p.dataset.tbPreset; render(); status.textContent = `Brand colour ${p.dataset.tbPreset}`; }
    const m = e.target.closest('[data-tb-mode]');
    if (m && generateTheme) {
      stage.setAttribute('data-und-mode', m.dataset.tbMode);
      tb.querySelectorAll('[data-tb-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x === m)));
      render();
    }
  });
  $('[data-tb-copy]').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(last.out.css); status.textContent = 'CSS copied to the clipboard.'; } catch { status.textContent = 'Could not copy. Select the code below.'; }
  });
  $('[data-tb-download]').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([last.out.css], { type: 'text/css' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${last.seed.name}.css`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = `${last.seed.name}.css downloaded.`;
  });

  import(tb.dataset.generator)
    .then((m) => {
      generateTheme = m.generateTheme;
      tb.querySelectorAll('[data-tb-ui]').forEach((el) => { el.hidden = false; });
      $('[data-tb-nojs]').hidden = true;
      note.textContent = 'Generated in your browser with the @und-ui/tokens theme generator.';
      render();
    })
    .catch(() => { $('[data-tb-nojs]').textContent = 'The theme generator could not load. Use the CLI instead: npx @und-ui/cli theme create mybrand --accent "#0b7a75".'; });
}
