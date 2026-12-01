/**
 * @und-ui/email: table-based, inline-styled HTML snippets built from UND UI
 * tokens. Every value is a hex colour or a px length, so the output works in
 * Outlook, Gmail, Apple Mail and other clients that ignore custom properties.
 */
import tokens from '../dist/tokens.js';

export const themes = Object.freeze(Object.keys(tokens));

const SAFE_URL = /^(https?:|mailto:|tel:)/i;

/** Escape text for HTML element content and double-quoted attribute values. */
export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeHref(href) {
  const url = String(href).trim();
  if (!SAFE_URL.test(url)) {
    throw new Error(`@und-ui/email: only http(s), mailto and tel links are allowed, got "${url}"`);
  }
  return escapeHtml(url);
}

/** Resolved email values for a theme ("light" by default; "dark" for dark-first templates). */
export function emailTokens(theme = 'ujala', mode = 'light') {
  // Own keys only: a name such as "constructor" or "__proto__" is not a theme.
  const t = typeof theme === 'string' && Object.hasOwn(tokens, theme) ? tokens[theme] : undefined;
  if (!t) throw new Error(`@und-ui/email: unknown theme "${theme}" (${themes.join(', ')})`);
  return t[mode === 'dark' ? 'dark' : 'light'];
}

const style = (decls) =>
  Object.entries(decls)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}:${v}`)
    .join(';');

/** Font stacks contain single quotes; they stay valid inside double-quoted style attributes. */
const attr = (css) => css.replaceAll('"', '&quot;');

/**
 * A bulletproof button: a one-cell table whose cell carries the background
 * (Outlook ignores padding and radius on links) and a link that carries the
 * padding, so the whole button is clickable everywhere else.
 */
export function button({
  href,
  label,
  theme = 'ujala',
  mode = 'light',
  variant = 'solid',
  align = 'left',
}) {
  const v = emailTokens(theme, mode);
  const c = v.color;
  const solid = variant !== 'outline';
  const bg = solid ? c.accent : c.surface;
  const fg = solid ? c.onAccent : c.accentText;
  const link = style({
    display: 'inline-block',
    padding: `${v.space['3']} ${v.space['5']}`,
    border: `${v.border} solid ${c.accent}`,
    'border-radius': v.radius.control,
    'background-color': bg,
    color: fg,
    'font-family': v.fontFamily.body,
    'font-size': v.text.body.size,
    'font-weight': v.weight.semibold,
    'line-height': v.text.body.lineHeight,
    'text-decoration': 'none',
  });
  return [
    `<table role="presentation" border="0" cellpadding="0" cellspacing="0" align="${align === 'center' ? 'center' : 'left'}" style="border-collapse:separate">`,
    '<tr>',
    `<td align="center" bgcolor="${bg}" style="${attr(style({ 'border-radius': v.radius.control, 'background-color': bg }))}">`,
    `<a href="${safeHref(href)}" target="_blank" rel="noopener" style="${attr(link)}">${escapeHtml(label)}</a>`,
    '</td>',
    '</tr>',
    '</table>',
  ].join('');
}

/**
 * A card: a full-width one-cell table with a hairline border. `text` is escaped.
 * `html` is inserted as is, for trusted markup such as button() output; never pass user input.
 */
export function card({ title, text, html, theme = 'ujala', mode = 'light', width = 560 }) {
  const v = emailTokens(theme, mode);
  const c = v.color;
  const cell = style({
    padding: v.space['6'],
    border: `${v.border} solid ${c.border}`,
    'border-radius': v.radius.card,
    'background-color': c.surface,
  });
  const heading = style({
    margin: `0 0 ${v.space['2']}`,
    color: c.text,
    'font-family': v.fontFamily.heading,
    'font-size': v.text.heading.size,
    'font-weight': v.text.heading.weight,
    'line-height': v.text.heading.lineHeight,
  });
  const body = style({
    margin: `0 0 ${html ? v.space['4'] : '0'}`,
    color: c.textMuted,
    'font-family': v.fontFamily.body,
    'font-size': v.text.body.size,
    'line-height': v.text.body.lineHeight,
  });
  const w = Math.max(1, Math.round(Number(width)));
  return [
    `<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="${w}" style="width:100%;max-width:${w}px;border-collapse:separate">`,
    '<tr>',
    `<td bgcolor="${c.surface}" style="${attr(cell)}">`,
    title ? `<h2 style="${attr(heading)}">${escapeHtml(title)}</h2>` : '',
    text ? `<p style="${attr(body)}">${escapeHtml(text)}</p>` : '',
    html ?? '',
    '</td>',
    '</tr>',
    '</table>',
  ].join('');
}
