import { css, unsafeCSS } from 'lit';
import { accordionLightStyles } from '../accordion/accordion.styles.js';

/** Shadow styles for `und-collapsible` (the host only; the `details` is light DOM). */
export const collapsibleStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }
  }
`;

/**
 * Light-DOM styles for the `<details>` inside `und-collapsible`: the accordion's
 * rules with the selector scope swapped, so both share one source (and the
 * same `--und-accordion-*` custom properties). The text is built from our own
 * stylesheet, never from author input.
 */
export const collapsibleLightStyles = unsafeCSS(
  `${accordionLightStyles.cssText.replaceAll(':where(und-accordion)', ':where(und-collapsible)')}
  @layer und.components {
    /* Astryx's Collapsible chevron is the 20px icon: an 11px glyph with a
       2px stroke, in the same 17px slot. */
    :where(und-collapsible) > details > summary::after {
      inline-size: calc(var(--_chev) * 0.46);
      block-size: calc(var(--_chev) * 0.46);
      margin-inline: calc(var(--_chev) * 0.27);
      border-block-end-width: 1.75px;
      border-inline-end-width: 1.75px;
    }
  }`,
);
