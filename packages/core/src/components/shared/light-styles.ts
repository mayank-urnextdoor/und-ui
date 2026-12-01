/**
 * Light-DOM styles for components whose native elements stay in the light
 * DOM (ADR 0002): the form controls' `<input>`, label and error parts, the
 * `<select>` inside `und-select`, the `<table>` inside `und-table`, the
 * `<details>` inside `und-accordion`. Shadow styles cannot reach these
 * nodes, so the components adopt constructable stylesheets into the tree
 * that contains them (the document or an enclosing shadow root), once per
 * tree. Constructable stylesheets are allowed under a strict CSP
 * (`style-src` without `'unsafe-inline'`).
 *
 * The rules live in `@layer und.components` and use `und-`-prefixed classes
 * or `:where()`, so consumer styles win without `!important`, exactly like
 * `@und-ui/css` (form controls adopt the same CSS text; a parity test keeps
 * the two in sync).
 */
import type { CSSResult } from 'lit';
import { isServer } from '../../utils/ssr-safe.js';

/** Adopts `styles` into the root node of `host`. Safe to call repeatedly. */
export function adoptLightStyles(host: Element, styles: CSSResult | readonly CSSResult[]): void {
  if (isServer) return;
  const root = host.getRootNode();
  if (!(root instanceof Document || root instanceof ShadowRoot)) return;
  let adopted = root.adoptedStyleSheets;
  let changed = false;
  for (const result of Array.isArray(styles) ? styles : [styles]) {
    const sheet = result.styleSheet;
    if (!sheet || adopted.includes(sheet)) continue;
    adopted = [...adopted, sheet];
    changed = true;
  }
  if (!changed) return;
  try {
    root.adoptedStyleSheets = adopted;
  } catch {
    // A sheet built in another document (iframes) cannot be adopted here.
    // The CSS-only layer (@und-ui/css) covers that case.
  }
}
