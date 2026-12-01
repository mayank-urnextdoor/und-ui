/**
 * URL helpers for components that render links or images (`und-button href`,
 * `und-link`, `und-card`, `und-breadcrumb-item`, `und-pagination`,
 * `und-avatar src`). Lit escapes attribute values but does not judge URLs, so
 * every URL a component puts on an `href` or `src` goes through an
 * allowlist here (research 03 §6.4).
 *
 * Allowed by default:
 * - links: `http:`, `https:`, `mailto:`, `tel:`, relative URLs and fragments;
 * - images: `http:`, `https:`, `blob:`, `data:image/...` and relative URLs.
 *
 * Other schemes are rejected unless the page opts in with
 * `setAllowedUrlSchemes()`. `javascript:` and `vbscript:` can never be allowed.
 */

const LINK_SCHEMES = ['http', 'https', 'mailto', 'tel'];
const IMAGE_SCHEMES = ['http', 'https', 'blob'];

/** Schemes that run script when navigated to; no opt-in can allow them. */
const FORBIDDEN_SCHEMES = new Set(['javascript', 'vbscript']);

const SCHEME = /^([a-z][a-z\d+.-]*):/i;
const SCHEME_NAME = /^[a-z][a-z\d+.-]*$/;

let extraSchemes = new Set<string>();

/**
 * Opts in to more URL schemes for every UND UI `href` and `src`, for
 * example `setAllowedUrlSchemes(['sms', 'geo'])`. The list replaces the
 * previous opt-in (pass `[]` to reset to the defaults). Names are matched
 * case-insensitively, without the trailing colon. `javascript` and
 * `vbscript` throw. Call it once at start-up, before rendering; elements
 * already rendered are not re-checked.
 */
export function setAllowedUrlSchemes(schemes: Iterable<string>): void {
  const next = new Set<string>();
  for (const raw of schemes) {
    const scheme = raw.trim().toLowerCase().replace(/:$/, '');
    if (!SCHEME_NAME.test(scheme)) throw new TypeError(`Invalid URL scheme "${raw}".`);
    if (FORBIDDEN_SCHEMES.has(scheme)) {
      throw new TypeError(`The "${scheme}:" scheme can run script and cannot be allowed.`);
    }
    next.add(scheme);
  }
  extraSchemes = next;
}

/** The schemes added with `setAllowedUrlSchemes()`. */
export function getAllowedUrlSchemes(): string[] {
  return [...extraSchemes];
}

/**
 * The scheme of `url` in lower case (`''` for a relative URL) and what
 * follows it. Browsers ignore ASCII tab/newline anywhere in a URL and strip
 * leading C0 controls and spaces, so those are removed first.
 */
function parseScheme(url: string): { scheme: string; rest: string } {
  // eslint-disable-next-line no-control-regex
  const normalized = url.replace(/[\t\n\r]/g, '').replace(/^[\u0000- ]+/, '');
  const match = SCHEME.exec(normalized);
  if (!match) return { scheme: '', rest: normalized };
  return { scheme: (match[1] ?? '').toLowerCase(), rest: normalized.slice(match[0].length) };
}

function allowed(scheme: string, defaults: readonly string[]): boolean {
  if (FORBIDDEN_SCHEMES.has(scheme)) return false;
  return defaults.includes(scheme) || extraSchemes.has(scheme);
}

/**
 * Returns `href` when it is safe to put on an `<a>`, otherwise `undefined`.
 * Relative URLs and fragments are always allowed.
 */
export function safeHref(href: string | null | undefined): string | undefined {
  if (href == null) return undefined;
  const { scheme } = parseScheme(href);
  return scheme === '' || allowed(scheme, LINK_SCHEMES) ? href : undefined;
}

/**
 * Returns `src` when it is safe to put on an `<img>`, otherwise `undefined`.
 * `data:` URLs must be images (`data:image/...`).
 */
export function safeImageSrc(src: string | null | undefined): string | undefined {
  if (src == null) return undefined;
  const { scheme, rest } = parseScheme(src);
  if (scheme === '' || allowed(scheme, IMAGE_SCHEMES)) return src;
  if (scheme === 'data' && /^image\//i.test(rest)) return src;
  return undefined;
}

/** Targets that keep the link in a browsing context the page already has. */
const SAME_CONTEXT_TARGETS = new Set(['', '_self', '_parent', '_top']);

/**
 * True when a link with this `target` can open a new browsing context: any
 * target other than `_self`, `_parent` or `_top` (keywords compared
 * case-insensitively, as browsers do), including named windows. The value is
 * not trimmed: browsers treat `" _self"` as a window name, which opens one.
 */
export function opensNewContext(target: string | null | undefined): boolean {
  return !SAME_CONTEXT_TARGETS.has((target ?? '').toLowerCase());
}

/**
 * The `rel` for a link: `noopener noreferrer` is added whenever the link can
 * open another browsing context (see `opensNewContext()`).
 */
export function linkRel(
  target: string | null | undefined,
  rel: string | null | undefined,
): string | undefined {
  const tokens = new Set((rel ?? '').split(/\s+/).filter(Boolean));
  if (opensNewContext(target)) {
    tokens.add('noopener');
    tokens.add('noreferrer');
  }
  return tokens.size > 0 ? [...tokens].join(' ') : undefined;
}
