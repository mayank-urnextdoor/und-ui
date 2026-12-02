import { css } from 'lit';

/** Shadow styles for the built-in trigger of `und-more-menu` (on top of the menu styles). */
export const moreMenuStyles = css`
  @layer und.components {
    .trigger {
      display: inline-grid;
      place-items: center;
      box-sizing: border-box;
      inline-size: 2.25rem;
      block-size: 2.25rem;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control, 0.375rem);
      background: transparent;
      color: var(--und-fg-muted, #4b5060);
      font: inherit;
      cursor: pointer;
    }

    .trigger:hover,
    .trigger[aria-expanded='true'] {
      background: var(--und-bg-muted-hover, #e4e6ee);
      color: var(--und-fg-default, #1b1d26);
    }

    .trigger:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .trigger svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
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
