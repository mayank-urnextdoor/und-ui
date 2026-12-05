// Resolve a theme's headline colours (light mode, or dark for dark-only themes) from the built
// token CSS: the theme file first, then base.css. Light values come first in each file, dark
// values later, so the first match is light and the second is dark. Unresolvable -> fallback.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map();
const read = (p) => {
  if (!cache.has(p)) cache.set(p, existsSync(p) ? readFileSync(p, 'utf8') : '');
  return cache.get(p);
};

const COLOR_OR_VAR = /^(?:var\(|#|rgba?\(|hsla?\(|oklch\(|oklab\(|color\()/i;

function decls(css, name) {
  const re = new RegExp(String.raw`${name}\s*:\s*([^;]+);`, 'g');
  // Keep var() references and real colour values; skip forced-colors keywords such as Highlight.
  return [...css.matchAll(re)].map((m) => m[1].trim()).filter((v) => COLOR_OR_VAR.test(v));
}

export function themeColors(undDir, id, { dark = false } = {}) {
  const base = read(join(undDir, 'tokens/css/base.css'));
  const theme = id === 'ujala' ? '' : read(join(undDir, `tokens/css/themes/${id}.css`));
  const pick = (list) => (list.length ? (dark ? list[Math.min(1, list.length - 1)] : list[0]) : null);
  const resolve = (name, depth = 0) => {
    if (depth > 8) return null;
    const v = pick(decls(theme, name)) ?? pick(decls(base, name));
    if (!v) return null;
    const ref = /^var\(\s*(--[a-z0-9-]+)\s*(?:,[^)]*)?\)$/i.exec(v);
    return ref ? resolve(ref[1], depth + 1) : v;
  };
  const get = (name, fb) => {
    const v = resolve(name);
    return v && /^(#[0-9a-f]{3,8}|rgba?\(|hsla?\(|oklch\(|oklab\(|color\()/i.test(v) ? v : fb;
  };
  return {
    accent: get('--und-accent-solid', '#504fec'),
    soft: get('--und-accent-bg', '#eeeefe'),
    canvas: get('--und-bg-canvas', '#ffffff'),
    surface: get('--und-bg-surface', '#ffffff'),
    ink: get('--und-fg-default', '#1b1b1f'),
    muted: get('--und-fg-muted', '#60606c'),
  };
}
