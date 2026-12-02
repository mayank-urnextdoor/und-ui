import { css } from 'lit';

/** Shadow styles for `und-mobile-nav` (the off-canvas panel is an `und-drawer`). */
export const mobileNavStyles = css`
  @layer und.components {
    :host {
      display: inline-block;
    }

    :host([hidden]) {
      display: none;
    }

    .toggle {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-block-size: var(--und-target-min, 24px);
      min-inline-size: var(--und-target-min, 24px);
      padding: var(--und-mobile-nav-toggle-padding, 0.5rem);
      border: 0;
      border-radius: var(--und-mobile-nav-toggle-radius, 0.375rem);
      background: transparent;
      color: var(--und-fg-default, #1a1d21);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .toggle:hover {
      background: var(--und-bg-subtle, #f3f4f7);
    }

    .toggle:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .icon {
      inline-size: 1.5rem;
      block-size: 1.5rem;
    }

    @media (pointer: coarse) {
      .toggle {
        min-block-size: var(--und-target-min-coarse, 44px);
        min-inline-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .toggle:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
