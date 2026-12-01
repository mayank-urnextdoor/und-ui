/**
 * URL helpers for components that render links (`und-button href`,
 * `und-link`). Lit escapes attribute values but does not judge URLs, so
 * script-capable schemes are rejected here (research 03 §6.4).
 */

/** Schemes that can run script or render active documents when navigated to. */
const UNSAFE_SCHEME = /^(?:javascript|vbscript|data):/i;

/**
 * Returns `href` when it is safe to put on an `<a>`, otherwise `undefined`.
 * Browsers ignore ASCII tab/newline anywhere in a URL and strip leading
 * C0 controls and spaces, so those are removed before the scheme check.
 */
export function safeHref(href: string | null | undefined): string | undefined {
  if (href == null) return undefined;
  // eslint-disable-next-line no-control-regex
  const normalized = href.replace(/[\t\n\r]/g, '').replace(/^[\u0000- ]+/, '');
  return UNSAFE_SCHEME.test(normalized) ? undefined : href;
}

/**
 * The `rel` for a link: `noopener noreferrer` is always added when the link
 * opens a new browsing context (`target="_blank"`).
 */
export function linkRel(
  target: string | null | undefined,
  rel: string | null | undefined,
): string | undefined {
  const tokens = new Set((rel ?? '').split(/\s+/).filter(Boolean));
  if (target === '_blank') {
    tokens.add('noopener');
    tokens.add('noreferrer');
  }
  return tokens.size > 0 ? [...tokens].join(' ') : undefined;
}
