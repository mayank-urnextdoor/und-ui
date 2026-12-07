import { css } from 'lit';

/**
 * Base type for component hosts, like the theme root of the Astryx docs: the body face, the
 * body size and line height (14/20 in the palette themes) and the default text colour. Without
 * it a component inherits whatever the page sets (often 16px and `line-height: normal`).
 *
 * The rule sits in `@layer und.base`, below every component's own `und.components` rules, and
 * page styles on the element still win. It has no literal fallbacks on purpose: before
 * `@und-ui/tokens` loads, the declarations are invalid and the host inherits as before.
 *
 * Inline text elements that flow inside prose (citation, code, heading, icon, kbd, link,
 * spinner, status-dot, text, timestamp, visually-hidden) and layout primitives that wrap page
 * content (app-shell, aspect-ratio, center, grid, grid-item, layout, scroll-area, section,
 * snap-paging, stack, swipe, swipe-action) opt out with `static inheritsType = true`.
 */
export const hostTypeStyles = css`
  @layer und.base, und.components;

  @layer und.base {
    :host {
      font-family: var(--und-text-body-md-family);
      font-size: var(--und-text-body-md-size);
      line-height: var(--und-text-body-md-lh);
      color: var(--und-fg-default);
    }
  }
`;
