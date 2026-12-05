// /themes/builder. Generates a theme stylesheet from the form and applies it to the preview with a
// constructable stylesheet (CSSOM, allowed by the strict CSP; no <style> injection, no innerHTML).
//
// Engine contract (official generator, @und-ui/tokens/generate, used when the build staged it):
//   export function generateTheme(input: { name, accent, neutral, radius, typeface, density })
//     -> { css: string, scale?: { light: string[12], dark: string[12] }, report?: { label, ratio, pass }[] }
// Without it, the small OKLCH generator below produces the same shape.
const tb = document.querySelector('[data-tb]');

// ---------- colour maths (OKLCH <-> sRGB, WCAG contrast) ----------
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
}
const rgbToHex = (rgb) => '#' + rgb.map((v) => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0')).join('');
function rgbToOklch([r, g, b]) {
  [r, g, b] = [r, g, b].map(toLin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}
function oklchToRgb(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(toGam);
}
// Reduce chroma until the colour fits sRGB.
function fit(L, C, H) {
  let rgb = oklchToRgb(L, C, H);
  for (let c = C; c > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005 || Number.isNaN(v)); c -= 0.004) rgb = oklchToRgb(L, c, H);
  return rgbToHex(rgb);
}
const lum = (hex) => { const [r, g, b] = hexToRgb(hex).map(toLin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
// Smallest alpha that composites `target` over `bg` (both hex) -> rgba().
function alphaOver(target, bg) {
  const t = hexToRgb(target), b = hexToRgb(bg);
  let a = 0;
  t.forEach((v, i) => { a = Math.max(a, v > b[i] ? (v - b[i]) / (1 - b[i] || 1) : v < b[i] ? (b[i] - v) / (b[i] || 1) : 0); });
  a = clamp(Math.ceil(a * 1000) / 1000, 0.001, 1);
  const c = t.map((v, i) => clamp((v - (1 - a) * b[i]) / a, 0, 1));
  return `rgb(${c.map((v) => Math.round(v * 255)).join(' ')} / ${a})`;
}

// ---------- fallback generator ----------
const LIGHT = { L: [0.993, 0.982, 0.958, 0.93, 0.9, 0.865, 0.815, 0.75, null, null, 0.5, 0.3], C: [0.02, 0.05, 0.14, 0.24, 0.33, 0.42, 0.52, 0.7, 1, 1, 0.9, 0.5] };
const DARK = { L: [0.17, 0.2, 0.255, 0.295, 0.335, 0.385, 0.45, 0.53, null, null, 0.8, 0.94], C: [0.12, 0.14, 0.3, 0.42, 0.5, 0.55, 0.62, 0.75, 1, 1, 0.65, 0.25] };
const FONTS = { inter: null, anek: 'var(--und-font-anek)', serif: 'var(--und-font-serif)', system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' };

function scaleFor(seedHex, curve, dark) {
  let [L, C, H] = rgbToOklch(hexToRgb(seedHex));
  C = Math.max(C, 0.02);
  if (dark) L = clamp(L, 0.5, 0.75);
  const steps = curve.L.map((l, i) => fit(l ?? (i === 8 ? L : L + (dark ? 0.05 : -0.05)), C * curve.C[i], H));
  // Text on the solid accent: white or near-black, whichever reads; nudge step 9 until it reaches 4.5:1.
  let on = contrast('#ffffff', steps[8]) >= contrast('#111111', steps[8]) ? '#ffffff' : '#111111';
  for (let d = 0; d < 0.3 && contrast(on, steps[8]) < 4.5; d += 0.01) {
    const l = on === '#ffffff' ? L - d : L + d;
    steps[8] = fit(l, C, H);
    steps[9] = fit(on === '#ffffff' ? l - 0.05 : l + 0.05, C, H);
  }
  // Accent text (step 11) must read on the canvas (step 1).
  for (let d = 0; d < 0.3 && contrast(steps[10], steps[0]) < 4.5; d += 0.01) steps[10] = fit(dark ? 0.8 + d : 0.5 - d, C * 0.9, H);
  return { steps, on, bg: dark ? '#111113' : '#ffffff' };
}

function fallbackGenerate({ name, accent, neutral, radius, typeface, density }) {
  const light = scaleFor(accent, LIGHT, false), dark = scaleFor(accent, DARK, true);
  const block = (s) => [
    ...s.steps.map((h, i) => `  --und-scale-accent-${i + 1}: ${h};`),
    ...s.steps.map((h, i) => `  --und-scale-accent-a${i + 1}: ${alphaOver(h, s.bg)};`),
    `  --und-scale-accent-contrast: ${s.on};`,
  ].join('\n');
  const sel = (extra) => `:where([data-und-theme="${name}"]${extra}, [data-und-theme="${name}"]${extra} :is([data-und-mode], [data-und-contrast]):not([data-und-theme]))`;
  const shared = [
    ...Array.from({ length: 12 }, (_, i) => `  --und-scale-neutral-${i + 1}: var(--und-color-${neutral}-${i + 1});`),
    ...Array.from({ length: 12 }, (_, i) => `  --und-scale-neutral-a${i + 1}: var(--und-color-${neutral}-a${i + 1});`),
    `  --und-scale-neutral-contrast: var(--und-color-${neutral}-contrast);`,
    `  --und-radius-factor: ${radius};`,
    ...(FONTS[typeface] ? ['body', 'heading', 'display'].map((k) => `  --und-typeface-${k}: ${FONTS[typeface]};`) : []),
  ].join('\n');
  const dense = density === 'compact'
    ? ['xs', 'sm', 'md', 'lg', 'xl'].map((k) => `  --und-control-height-${k}: var(--und-size-control-compact-${k});`).join('\n') + '\n  --und-density-scale: 0.75;\n'
    : '';
  const darkSel = `:where([data-und-theme="${name}"][data-und-mode="dark"], [data-und-mode="dark"] [data-und-theme="${name}"], [data-und-theme="${name}"] [data-und-mode="dark"])`;
  const css = `/* ${name}.css, made with the UND UI theme builder (https://ui.urnextdoor.com/themes/builder).
 * Load after base.css, then set data-und-theme="${name}". Brand colour ${accent}, neutral ${neutral}. */
${sel('')} {
${shared}
${dense}${block(light)}
}
${darkSel} {
${block(dark)}
}
@media (prefers-color-scheme: dark) {
  :where([data-und-theme="${name}"]:not([data-und-mode="light"]), [data-und-theme="${name}"] [data-und-mode="system"]) {
${block(dark).replace(/^/gm, '  ')}
  }
}
`;
  const report = [
    { label: 'Text on solid accent, light', ratio: contrast(light.on, light.steps[8]) },
    { label: 'Text on solid accent hover, light', ratio: contrast(light.on, light.steps[9]) },
    { label: 'Accent text on canvas, light', ratio: contrast(light.steps[10], light.steps[0]) },
    { label: 'Text on solid accent, dark', ratio: contrast(dark.on, dark.steps[8]) },
    { label: 'Accent text on canvas, dark', ratio: contrast(dark.steps[10], dark.steps[0]) },
  ].map((r) => ({ ...r, pass: r.ratio >= 4.5 }));
  return { css, scale: { light: light.steps, dark: dark.steps }, report };
}

// ---------- page ----------
if (tb) {
  const $ = (s) => tb.querySelector(s);
  const form = $('[data-tb-form]'), stage = $('[data-tb-stage]'), status = $('[data-tb-status]');
  const picker = $('#tb-accent-picker'), hexIn = $('#tb-accent');
  const sheet = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  let engine = fallbackGenerate, last = null, fontLoaded = false, timer = 0;

  tb.querySelectorAll('[data-tb-ui]').forEach((el) => { el.hidden = false; });
  $('[data-tb-nojs]').hidden = true;
  tb.querySelectorAll('[data-sw]').forEach((el) => el.style.setProperty('background', el.dataset.sw));

  const read = () => {
    const d = new FormData(form);
    let name = String(d.get('name') || '').trim().toLowerCase();
    if (!/^[a-z][a-z0-9-]{0,30}$/.test(name)) name = 'mybrand';
    const hex = hexToRgb(String(d.get('accent') || '')) ? String(d.get('accent')).trim().toLowerCase().replace(/^([^#])/, '#$1') : '#0b7a75';
    return { name, accent: hex, neutral: String(d.get('neutral')), radius: Number(d.get('radius')), typeface: String(d.get('typeface')), density: String(d.get('density')) };
  };

  const render = () => {
    const input = read();
    let out;
    try { out = engine(input); } catch { out = fallbackGenerate(input); }
    last = { input, out };
    sheet.replaceSync(out.css);
    stage.setAttribute('data-und-theme', input.name);
    form.elements.radiusOut.value = String(input.radius);
    if (input.typeface === 'anek' && !fontLoaded) {
      fontLoaded = true;
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = `${tb.dataset.undBase}fonts/css/anek-latin.css`;
      document.head.append(l);
    }
    // Scale swatches
    const mode = stage.getAttribute('data-und-mode');
    const steps = out.scale ? out.scale[mode === 'dark' ? 'dark' : 'light'] : [];
    $('[data-tb-scale]').replaceChildren(...steps.map((h, i) => {
      const li = document.createElement('li');
      li.className = 'tb-scale__step';
      li.style.setProperty('background', h);
      li.title = `Step ${i + 1}: ${h}`;
      const s = document.createElement('span');
      s.className = 'sr-only';
      s.textContent = `Step ${i + 1} ${h}`;
      li.append(s);
      return li;
    }));
    // Contrast report
    $('[data-tb-report]').replaceChildren(...(out.report || []).map((r) => {
      const li = document.createElement('li');
      li.className = r.pass ? 'is-pass' : 'is-fail';
      li.textContent = `${r.pass ? 'Pass' : 'Fail'}: ${r.label}, ${r.ratio.toFixed(2)}:1`;
      return li;
    }));
    // Code
    const code = $('[data-tb-code] code');
    if (code) code.textContent = out.css;
    const title = $('[data-tb-code] .code__title');
    if (title) title.textContent = `${input.name}.css`;
    $('[data-tb-name]').textContent = input.name;
  };
  const schedule = () => { clearTimeout(timer); timer = setTimeout(render, 60); };

  form.addEventListener('input', (e) => {
    if (e.target === picker) hexIn.value = picker.value;
    if (e.target === hexIn && hexToRgb(hexIn.value)) picker.value = hexIn.value.startsWith('#') ? hexIn.value : `#${hexIn.value}`;
    schedule();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  tb.addEventListener('click', (e) => {
    const p = e.target.closest('[data-tb-preset]');
    if (p) { hexIn.value = picker.value = p.dataset.tbPreset; render(); status.textContent = `Brand colour ${p.dataset.tbPreset}`; }
    const m = e.target.closest('[data-tb-mode]');
    if (m) {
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
    a.download = `${last.input.name}.css`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = `${last.input.name}.css downloaded.`;
  });

  const note = $('[data-tb-engine]');
  render();
  // Prefer the official generator from @und-ui/tokens when the site ships it.
  if (tb.dataset.generator) {
    import(tb.dataset.generator)
      .then((m) => {
        if (typeof m.generateTheme !== 'function') throw new Error('no generateTheme');
        const probe = m.generateTheme(read());
        if (!probe || typeof probe.css !== 'string') throw new Error('bad output');
        engine = m.generateTheme;
        note.textContent = 'Generated with the @und-ui/tokens theme generator.';
        render();
      })
      .catch(() => { note.textContent = 'Generated in your browser with the built-in OKLCH generator.'; });
  } else {
    note.textContent = 'Generated in your browser with the built-in OKLCH generator.';
  }
}
