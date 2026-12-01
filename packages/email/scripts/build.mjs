#!/usr/bin/env node
/**
 * Builds email-safe values from @und-ui/tokens: hex colours and px lengths only,
 * no custom properties, no @layer, no oklch(), no rem.
 *
 *   dist/tokens.js    resolved values per theme (light, plus dark where the theme has it)
 *   dist/<theme>.css  class-based CSS for a <style> block or a CSS inliner
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(PKG, 'dist');
const require = createRequire(import.meta.url);
const TOKENS_PKG = dirname(require.resolve('@und-ui/tokens/package.json'));

export const THEMES = ['ujala', 'kesar', 'neem', 'mitti', 'sutra', 'raat'];
const DARK_ONLY = new Set(['raat']);

const px = (value) => {
  const m = /^(-?[\d.]+)(rem|px)$/.exec(String(value).trim());
  if (!m) throw new Error(`Not a length: ${value}`);
  const n = m[2] === 'rem' ? Number(m[1]) * 16 : Number(m[1]);
  return `${Math.round(n * 100) / 100}px`;
};
const hex = (value) => {
  if (!/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`Not a 6-digit hex colour: ${value}`);
  return value.toLowerCase();
};
/** "600 1.375rem/1.3 Inter, …" -> { weight, size, lineHeight } in email units. */
const font = (shorthand) => {
  const m = /^(\d+) ([\d.]+rem)\/([\d.]+) /.exec(shorthand);
  if (!m) throw new Error(`Unexpected font shorthand: ${shorthand}`);
  const size = parseFloat(px(m[2]));
  return { weight: m[1], size: `${size}px`, lineHeight: `${Math.round(size * Number(m[3]))}px` };
};

function load(theme, variant) {
  const file = join(TOKENS_PKG, 'dist/json/flat', `${theme}.${variant}.json`);
  return JSON.parse(readFileSync(file, 'utf8'));
}

function resolve(t) {
  return {
    color: {
      canvas: hex(t['bg-canvas']),
      surface: hex(t['bg-surface']),
      subtle: hex(t['bg-subtle']),
      text: hex(t['fg-default']),
      textMuted: hex(t['fg-muted']),
      border: hex(t['border-default']),
      borderSubtle: hex(t['border-subtle']),
      accent: hex(t['accent-solid']),
      onAccent: hex(t['fg-on-accent']),
      accentText: hex(t['accent-fg']),
      link: hex(t['link-default']),
      danger: hex(t['status-danger-solid']),
      onDanger: hex(t['status-danger-on-solid']),
    },
    radius: { control: px(t['shape-control']), card: px(t['shape-card']) },
    space: Object.fromEntries(
      ['1', '2', '3', '4', '5', '6', '8'].map((k) => [k, px(t[`space-${k}`])]),
    ),
    border: px(t['border-width-hairline']),
    fontFamily: {
      body: t['typeface-body'],
      heading: t['typeface-heading'],
    },
    text: {
      body: font(t['text-body-md']),
      label: font(t['text-label-md']),
      heading: font(t['text-heading-md']),
    },
    weight: { semibold: String(t['font-weight-semibold']) },
  };
}

export function buildTokens() {
  return Object.fromEntries(
    THEMES.map((theme) => {
      const dark = resolve(load(theme, 'dark'));
      return [
        theme,
        DARK_ONLY.has(theme)
          ? { light: dark, dark }
          : { light: resolve(load(theme, 'light')), dark },
      ];
    }),
  );
}

function rules(v) {
  const c = v.color;
  return `.und-email-body {
  margin: 0;
  padding: 0;
  background-color: ${c.canvas};
  color: ${c.text};
  font-family: ${v.fontFamily.body};
  font-size: ${v.text.body.size};
  line-height: ${v.text.body.lineHeight};
}
.und-email-card {
  background-color: ${c.surface};
  border: ${v.border} solid ${c.border};
  border-radius: ${v.radius.card};
}
.und-email-card__title {
  margin: 0 0 ${v.space['2']};
  color: ${c.text};
  font-family: ${v.fontFamily.heading};
  font-size: ${v.text.heading.size};
  font-weight: ${v.text.heading.weight};
  line-height: ${v.text.heading.lineHeight};
}
.und-email-card__body {
  margin: 0;
  color: ${c.textMuted};
}
.und-email-button {
  display: inline-block;
  padding: ${v.space['3']} ${v.space['5']};
  border: ${v.border} solid ${c.accent};
  border-radius: ${v.radius.control};
  background-color: ${c.accent};
  color: ${c.onAccent};
  font-family: ${v.fontFamily.body};
  font-size: ${v.text.body.size};
  font-weight: ${v.weight.semibold};
  line-height: ${v.text.body.lineHeight};
  text-decoration: none;
}
.und-email-button--outline {
  background-color: transparent;
  color: ${c.accentText};
}
.und-email-link {
  color: ${c.link};
}
`;
}

export function buildCss(theme, values) {
  const indent = (css) => css.replace(/^(?=.)/gm, '  ');
  return `/* @und-ui/email: ${theme} theme. Generated from @und-ui/tokens. Hex and px only, safe to inline. */
${rules(values.light)}
@media (prefers-color-scheme: dark) {
${indent(rules(values.dark))}}
`;
}

const isCli = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isCli) {
  const tokens = buildTokens();
  mkdirSync(DIST, { recursive: true });
  writeFileSync(
    join(DIST, 'tokens.js'),
    `// Generated by scripts/build.mjs from @und-ui/tokens. Do not edit.\nexport default ${JSON.stringify(tokens, null, 2)};\n`,
  );
  for (const theme of THEMES)
    writeFileSync(join(DIST, `${theme}.css`), buildCss(theme, tokens[theme]));
  console.log(`@und-ui/email: wrote dist/tokens.js and ${THEMES.length} theme stylesheets`);
}
