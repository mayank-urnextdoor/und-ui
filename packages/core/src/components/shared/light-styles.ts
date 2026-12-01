/**
 * Light-DOM styles for components whose native elements stay in the light
 * DOM (ADR 0002): the `<select>` inside `und-select`, the `<table>` inside
 * `und-table`, the `<details>` inside `und-accordion`. Shadow styles cannot
 * reach descendants of slotted elements, so these components adopt one
 * constructable stylesheet into the tree that contains them (the document or
 * an enclosing shadow root), once per tree. Constructable stylesheets are
 * allowed under a strict CSP (`style-src` without `'unsafe-inline'`).
 *
 * The rules live in `@layer und.components` and use `:where()` so consumer
 * styles win without `!important`, exactly like `@und-ui/css`.
 */
import type { CSSResult } from 'lit';
import { isServer } from '../../utils/ssr-safe.js';

/** Adopts `styles` into the root node of `host`. Safe to call repeatedly. */
export function adoptLightStyles(host: Element, styles: CSSResult): void {
  if (isServer) return;
  const sheet = styles.styleSheet;
  if (!sheet) return;
  const root = host.getRootNode();
  if (!(root instanceof Document || root instanceof ShadowRoot)) return;
  if (root.adoptedStyleSheets.includes(sheet)) return;
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
}
