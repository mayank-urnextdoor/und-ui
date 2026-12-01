/**
 * Light-DOM-first form controls (ADR 0002) render their native parts in the
 * light DOM, where shadow styles cannot reach. Their styles are adopted into
 * the element's root node (the document, or the shadow root of the app that
 * renders the control) as layered `@layer und.components` sheets with
 * `und-`-prefixed classes, so consumer styles win without `!important`.
 *
 * The CSS text is the same as the CSS-only layer in `@und-ui/css` (a parity
 * test keeps the two in sync), so the component and the plain-HTML twin look
 * identical.
 */
import type { CSSResult } from 'lit';

type StyledRoot = Document | ShadowRoot;

/** Adopts `styles` into the root node of `host` once per root. */
export function adoptLightStyles(host: Element, styles: readonly CSSResult[]): void {
  const root = host.getRootNode();
  if (!(root instanceof Document || root instanceof ShadowRoot)) return;
  const target = root as StyledRoot;
  let adopted = target.adoptedStyleSheets;
  let changed = false;
  for (const result of styles) {
    const sheet = result.styleSheet;
    if (!sheet || adopted.includes(sheet)) continue;
    adopted = [...adopted, sheet];
    changed = true;
  }
  if (!changed) return;
  try {
    target.adoptedStyleSheets = adopted;
  } catch {
    // A sheet built in another document (iframes) cannot be adopted here.
    // The CSS-only layer (@und-ui/css) covers that case.
  }
}
