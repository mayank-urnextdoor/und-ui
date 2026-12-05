// ctx.themes: every theme the built @und-ui/tokens ships, discovered from tokens/css/themes/*.css
// (nabh, the default, is built into base.css and always first). Known themes get a name and a one-line
// summary here; a theme added to the tokens package later still shows up, named after its id.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { themeColors } from '../lib/theme-colors.mjs';

const META = {
  nabh: { name: 'Nabh', summary: 'The default. Clear sky blue on cool greys, system fonts and crisp corners.' },
  ujala: { name: 'Ujala', summary: 'Friendly and modern, in UND indigo.' },
  kesar: { name: 'Kesar', summary: 'Warm and festive. Rounder corners and Anek headings.' },
  neem: { name: 'Neem', summary: 'Calm and steady, with a green accent.' },
  mitti: { name: 'Mitti', summary: 'Editorial. Serif headings, a cream canvas, the softest corners and slower motion.' },
  raat: { name: 'Raat', summary: 'Made for night and media. Glass materials are on.', darkOnly: true },
  sutra: { name: 'Sutra', summary: 'Monochrome and precise. Geist type, sharp corners, compact density, quicker motion.' },
  neutral: { name: 'Neutral', summary: 'Quiet greys and a near-black primary. The plainest starting point.' },
  stone: { name: 'Stone', summary: 'Warm stone greys with a soft, natural feel.' },
  butter: { name: 'Butter', summary: 'Creamy yellows and rounded shapes. Friendly and bright.' },
  chocolate: { name: 'Chocolate', summary: 'Rich browns and warm neutrals.' },
  gothic: { name: 'Gothic', summary: 'Dark, dramatic and high contrast, with a blackletter mood.' },
  matcha: { name: 'Matcha', summary: 'Fresh greens and soft surfaces.' },
  y2k: { name: 'Y2K', summary: 'Playful chrome, bright accents and bold shapes.' },
};
const ORDER = ['nabh', 'ujala', 'neutral', 'stone', 'butter', 'chocolate', 'gothic', 'matcha', 'y2k', 'kesar', 'neem', 'mitti', 'raat', 'sutra'];

export const THEME_ID = /^[a-z0-9][a-z0-9-]{0,30}$/;

export default async (ctx) => {
  const dir = join(ctx.root, '.cache/und-ui/tokens/css/themes');
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.css')) : [];
  const ids = new Set(['nabh', ...files.map((f) => f.slice(0, -4)).filter((id) => THEME_ID.test(id))]);
  const rank = (id) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length);
  ctx.themes = [...ids]
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((id) => {
      const m = META[id] || {};
      const file = id === 'nabh' ? null : `tokens/css/themes/${id}.css`;
      const css = file ? readFileSync(join(ctx.root, '.cache/und-ui', file), 'utf8') : '';
      const darkOnly = m.darkOnly ?? (!!css && !/data-und-mode/.test(css) && /color-scheme:\s*dark/.test(css));
      return {
        id,
        name: m.name || id.replace(/(^|-)([a-z0-9])/g, (_, s, c) => (s ? ' ' : '') + c.toUpperCase()),
        summary: m.summary || `The ${id} theme from @und-ui/tokens.`,
        darkOnly,
        file, // relative to /und/<version>/, null for the built-in default
        colors: themeColors(join(ctx.root, '.cache/und-ui'), id, { dark: darkOnly }),
      };
    });
  // Swatch dots for the theme menus (.sw-<id>) and the theme tiles on /themes (.th-tile--<id>,
  // the theme's own canvas, text and accent), generated from the token files.
  ctx.assets.addCss('theme-swatches', ctx.themes.map((t) => {
    const c = t.colors;
    return `.sw-${t.id}{background:${c.accent}}\n.th-tile--${t.id}{background:linear-gradient(135deg,${c.canvas} 0%,${c.soft} 100%);color:${c.ink}}\n.th-tile--${t.id} .th-tile__dot{background:${c.accent}}`;
  }).join('\n') + '\n');
};
