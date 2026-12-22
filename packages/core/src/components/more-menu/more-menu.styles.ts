/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for the built-in trigger of `und-more-menu` (on top of the menu styles). */
export const moreMenuStyles = css`
  @layer und.components {
    .trigger {
      display: inline-grid;
      place-items: center;
      box-sizing: border-box;
      inline-size: var(--und-more-menu-size, var(--und-size-element-md, 2rem));
      block-size: var(--und-more-menu-size, var(--und-size-element-md, 2rem));
      padding: 0;
      border: 0;
      border-radius: var(--und-more-menu-radius, var(--und-radius-element, 0.5rem));
      background: transparent;
      color: var(--und-fg-muted, #4b5060);
      font: inherit;
      cursor: pointer;
    }

    :host([variant='secondary']) .trigger {
      background: var(--und-bg-muted, #f1f2f6);
      color: var(--und-fg-default, #1b1d26);
    }

    .trigger:hover,
    .trigger[aria-expanded='true'] {
      background: var(--und-bg-hover, #e4e6ee);
      color: var(--und-fg-default, #1b1d26);
    }

    .trigger:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .trigger svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    .trigger:active {
      background: var(--und-more-menu-pressed-bg, var(--und-bg-pressed, #e4e6ee));
    }

    @media (pointer: coarse) {
      .trigger {
        inline-size: var(--und-target-min-coarse, 44px);
        block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .trigger:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
