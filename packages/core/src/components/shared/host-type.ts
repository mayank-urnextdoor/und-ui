import { css } from 'lit';

/**
 * Base type for component hosts, like the theme root of the Astryx docs: the body face, the
 * body size and line height (14/20 in the palette themes) and the default text colour. Without
 * it a component inherits whatever the page sets (often 16px and `line-height: normal`).
 *
 * The rule sits in `@layer und.base`, below every component's own `und.components` rules, and
 * page styles on the element still win. It has no literal fallbacks on purpose: before
 * `@und-ui/tokens` loads, the declarations are invalid and the host inherits as before.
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

/**
 * Hosts that keep inheriting the surrounding type: inline text elements that flow inside prose
 * (they must match the paragraph around them) and layout primitives that wrap page content.
 */
export const INHERITS_TYPE: ReadonlySet<string> = new Set([
  // Inline text
  'und-citation',
  'und-code',
  'und-heading',
  'und-icon',
  'und-kbd',
  'und-link',
  'und-spinner',
  'und-status-dot',
  'und-text',
  'und-timestamp',
  'und-visually-hidden',
  // Layout primitives
  'und-app-shell',
  'und-aspect-ratio',
  'und-center',
  'und-grid',
  'und-grid-item',
  'und-layout',
  'und-scroll-area',
  'und-section',
  'und-snap-paging',
  'und-stack',
  'und-swipe',
  'und-swipe-action',
]);
