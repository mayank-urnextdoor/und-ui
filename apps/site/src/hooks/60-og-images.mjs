// Open Graph cards: 1200x630 PNG for every indexable page, drawn from an SVG template
// with @resvg/resvg-js and the Geist fonts in src/og/ (OFL, licence beside them).
//
// Path rule (src/lib/seo.mjs ogImagePath): page.og.image if set, else
//   '/' -> /og/home.png, '/a/b' -> /og/a/b.png; noindex pages use /og/default.png.
// /og/default.png (site card) is always written. Only paths under /og/ are generated.
//
// Card: brand mark + "UND UI", a section pill, the title (wrapped, sized to fit three
// lines), a two-line promise (page.og.tagline, else the description), the host, and
// UND Indigo (#504fec) accents on a light canvas.
//
// Rendering takes ~100 ms a card, so finished PNGs are cached in .cache/og/ (git-ignored)
// under a hash of everything that shapes them: this file, the fonts and the card inputs.

import { createHash } from 'node:crypto';
import { readFileSync, existsSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { isIndexable, ogImagePath, OG_WIDTH as W, OG_HEIGHT as H } from '../lib/seo.mjs';

const here = fileURLToPath(import.meta.url);

const SECTION_LABEL = {
  home: 'Design system',
  docs: 'Docs',
  components: 'Component',
  themes: 'Themes',
  playground: 'Playground',
  changelog: 'Changelog',
  templates: 'Template',
  blog: 'Blog',
  community: 'Community',
  sandbox: 'Sandbox',
};

const C = {
  canvas: '#f7f7fb',
  ink: '#111127',
  muted: '#5c5e78',
  primary: '#504fec',
  tint: '#ececfd',
  line: '#e3e3ef',
};

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---- text measurement: per-character advance at 100px, measured once with resvg ----
function makeMeasure(fontOpts) {
  const tables = { 700: new Map(), 500: new Map() };
  const bboxW = (text, weight) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="200"><text x="0" y="150" font-family="Geist" font-weight="${weight}" font-size="100" xml:space="preserve">${esc(text)}</text></svg>`;
    const b = new Resvg(svg, { font: fontOpts }).getBBox();
    return b ? b.width : 0;
  };
  const base = { 700: null, 500: null };
  const adv = (ch, weight) => {
    const t = tables[weight];
    if (!t.has(ch)) {
      base[weight] ??= bboxW('HH', weight);
      t.set(ch, Math.max(0, bboxW(`H${ch}H`, weight) - base[weight]));
    }
    return t.get(ch);
  };
  return (text, size, weight) => ([...text].reduce((w, ch) => w + adv(ch, weight), 0) * size) / 100;
}

function wrap(measure, text, size, weight, maxW) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const w of words) {
    const tryLine = line ? `${line} ${w}` : w;
    if (line && measure(tryLine, size, weight) > maxW) {
      lines.push(line);
      line = w;
    } else line = tryLine;
  }
  if (line) lines.push(line);
  return lines;
}

function clampLines(measure, lines, max, size, weight, maxW) {
  if (lines.length <= max) return lines;
  const out = lines.slice(0, max);
  let last = out[max - 1];
  while (last && measure(`${last}...`, size, weight) > maxW) last = last.replace(/\s*\S+$/, '');
  out[max - 1] = `${last.replace(/[,.;:]$/, '')}...`;
  return out;
}

function cardSvg(measure, { title, pill, tagline, host }) {
  const pad = 80;
  const textW = W - pad * 2;

  // Title: largest size from 80 down to 52 that fits in three lines.
  let size = 80;
  let titleLines = wrap(measure, title, size, 700, textW);
  while (titleLines.length > 3 && size > 52) {
    size -= 4;
    titleLines = wrap(measure, title, size, 700, textW);
  }
  titleLines = clampLines(measure, titleLines, 3, size, 700, textW);
  const lh = Math.round(size * 1.12);

  const tagSize = 30;
  const tagLines = clampLines(measure, wrap(measure, tagline, tagSize, 500, textW), 2, tagSize, 500, textW);

  const pillSize = 24;
  const pillW = Math.round(measure(pill, pillSize, 500) + 44);
  const titleTop = 250;
  const tagTop = titleTop + (titleLines.length - 1) * lh + 64;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${C.canvas}"/>
<circle cx="1110" cy="70" r="210" fill="${C.tint}"/>
<circle cx="1150" cy="40" r="96" fill="none" stroke="${C.primary}" stroke-opacity="0.25" stroke-width="3"/>
<rect x="40" y="40" width="${W - 80}" height="${H - 80}" rx="36" fill="#ffffff" stroke="${C.line}" stroke-width="2"/>
<g transform="translate(${pad},${pad})">
  <rect width="56" height="56" rx="16" fill="${C.primary}"/>
  <path d="M17 15v15a11 11 0 0 0 22 0V15" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  <text x="76" y="40" font-family="Geist" font-weight="700" font-size="34" fill="${C.ink}">UND UI</text>
</g>
<g transform="translate(${W - pad - pillW},${pad + 6})">
  <rect width="${pillW}" height="44" rx="22" fill="${C.tint}"/>
  <text x="${pillW / 2}" y="30" text-anchor="middle" font-family="Geist" font-weight="500" font-size="${pillSize}" fill="${C.primary}">${esc(pill)}</text>
</g>
${titleLines
  .map((l, i) => `<text x="${pad}" y="${titleTop + i * lh}" font-family="Geist" font-weight="700" font-size="${size}" fill="${C.ink}" xml:space="preserve">${esc(l)}</text>`)
  .join('\n')}
${tagLines
  .map((l, i) => `<text x="${pad}" y="${tagTop + i * 40}" font-family="Geist" font-weight="500" font-size="${tagSize}" fill="${C.muted}" xml:space="preserve">${esc(l)}</text>`)
  .join('\n')}
<rect x="${pad}" y="${H - pad - 34}" width="48" height="6" rx="3" fill="${C.primary}"/>
<text x="${pad + 64}" y="${H - pad - 24}" font-family="Geist" font-weight="500" font-size="26" fill="${C.ink}">${esc(host)}</text>
<text x="${W - pad}" y="${H - pad - 24}" text-anchor="end" font-family="Geist" font-weight="500" font-size="22" fill="${C.muted}">Open source, MIT</text>
</svg>`;
}

export default async function ogImages(ctx) {
  const ogDir = join(ctx.root, 'src/og');
  const fontFiles = ['Geist-Bold.ttf', 'Geist-Medium.ttf'].map((f) => join(ogDir, f));
  for (const f of fontFiles) if (!existsSync(f)) throw new Error(`og images: missing font ${f}`);
  const fontOpts = { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Geist' };
  const measure = makeMeasure(fontOpts);
  const host = new URL(ctx.site.baseUrl).host;

  const cacheDir = join(ctx.root, '.cache/og');
  mkdirSync(cacheDir, { recursive: true });
  const salt = createHash('sha256')
    .update(readFileSync(here))
    .update(readFileSync(fontFiles[0]))
    .update(readFileSync(fontFiles[1]))
    .update(host)
    .digest('hex');

  const jobs = new Map(); // url path -> card inputs
  jobs.set(ctx.site.ogImage, { title: ctx.site.tagline, pill: 'Design system', tagline: ctx.site.description });
  for (const p of ctx.pages) {
    if (!isIndexable(ctx, p)) continue;
    const url = ogImagePath(ctx, p);
    if (!url.startsWith('/og/') || !url.endsWith('.png') || jobs.has(url)) continue;
    const home = p.path === '/';
    jobs.set(url, {
      title: p.og?.title ?? (home ? ctx.site.tagline : p.title),
      pill: p.og?.pill ?? SECTION_LABEL[p.section] ?? 'UND UI',
      tagline: p.og?.tagline ?? p.description ?? ctx.site.description,
    });
  }

  let rendered = 0;
  for (const [url, card] of jobs) {
    const out = join(ctx.dist, url.slice(1));
    mkdirSync(dirname(out), { recursive: true });
    const key = createHash('sha256').update(salt).update(JSON.stringify(card)).digest('hex').slice(0, 32);
    const cached = join(cacheDir, `${key}.png`);
    if (!existsSync(cached)) {
      const png = new Resvg(cardSvg(measure, { ...card, host }), { font: fontOpts, fitTo: { mode: 'original' } })
        .render()
        .asPng();
      writeFileSync(cached, png);
      rendered++;
    }
    copyFileSync(cached, out);
  }
  if (rendered) console.log(`og images: rendered ${rendered}, cached ${jobs.size - rendered}`);
}
