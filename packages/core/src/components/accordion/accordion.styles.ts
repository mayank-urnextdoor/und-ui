/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-accordion` (the host only; items are light DOM). */
export const accordionStyles = css`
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
 * Light-DOM styles for the native `<details>` and `<summary>` children,
 * adopted into the containing tree. `@und-ui/css` (`.und-accordion`) carries
 * the same declarations; a parity test keeps the custom property lists in
 * sync and compares computed styles.
 */
export const accordionLightStyles = css`
  @layer und.components {
    :where(und-accordion) > details {
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      color: var(--und-fg-default, #1b1d22);
    }

    :where(und-accordion) > details[open] {
      padding-block-end: var(--und-accordion-panel-padding, 1rem);
    }

    :where(und-accordion) > details > summary {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: space-between;
      min-block-size: var(--und-accordion-trigger-height, 3rem);
      padding-block: 0.5rem;
      padding-inline: 0;
      font-size: var(--und-accordion-font-size, var(--und-text-body-lg-size, 1.125rem));
      font-weight: var(--und-accordion-font-weight, 600);
      line-height: 1.5;
      list-style: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    :where(und-accordion) > details > summary::-webkit-details-marker {
      display: none;
    }

    :where(und-accordion) > details > summary::after {
      flex: none;
      inline-size: 0.5em;
      block-size: 0.5em;
      margin-inline-end: 0.25em;
      border-block-end: 2px solid currentcolor;
      border-inline-end: 2px solid currentcolor;
      content: '';
      transform: translateY(-25%) rotate(45deg);
      transition: transform var(--und-duration-fast, 120ms) ease;
    }

    :where(und-accordion) > details > summary:dir(rtl)::after {
      transform: translateY(-25%) rotate(-45deg);
    }

    :where(und-accordion) > details[open] > summary::after {
      transform: translateY(25%) rotate(225deg);
    }

    :where(und-accordion) > details[open] > summary:dir(rtl)::after {
      transform: translateY(25%) rotate(-225deg);
    }

    :where(und-accordion) > details > summary:hover {
      color: var(--und-fg-default, #1b1d22);
    }

    :where(und-accordion) > details > summary:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    @media (prefers-reduced-motion: reduce) {
      :where(und-accordion) > details > summary::after {
        transition: none;
      }
    }

    @media (pointer: coarse) {
      :where(und-accordion) > details > summary {
        min-block-size: max(
          var(--und-accordion-trigger-height, 3rem),
          var(--und-target-min-coarse, 44px)
        );
      }
    }

    @media (forced-colors: active) {
      :where(und-accordion) > details {
        border-color: CanvasText;
      }

      :where(und-accordion) > details > summary {
        color: ButtonText;
      }

      :where(und-accordion) > details > summary:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
