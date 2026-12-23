/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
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
      padding: var(--und-mobile-nav-toggle-padding, var(--und-space-2, 0.5rem));
      border: 0;
      border-radius: var(--und-mobile-nav-toggle-radius, var(--und-radius-element, 0.5rem));
      background: transparent;
      color: var(--und-fg-default, #1a1d21);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .toggle:hover {
      background: var(--und-mobile-nav-toggle-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    }

    .toggle:active {
      background: var(--und-mobile-nav-toggle-pressed-bg, var(--und-bg-pressed, rgb(0 0 0 / 10%)));
    }

    .toggle:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    /* The panel, like Astryx's: a 48px header row with a divider, and an 8px
       inset around the title, close button and navigation. */
    und-drawer::part(header) {
      align-items: center;
      min-block-size: var(--und-space-12, 3rem);
      padding-block: 0;
      padding-inline: var(--und-space-2, 0.5rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
    }

    /* Never wider than 85% of the viewport: a strip of the page stays
       visible beside the panel as a target for the closing tap (as Astryx). */
    und-drawer::part(dialog) {
      max-inline-size: 85vw;
    }

    und-drawer::part(title) {
      margin-inline-start: var(--und-space-1, 0.25rem);
    }

    und-drawer::part(close-button) {
      margin-inline-end: 0;
    }

    und-drawer::part(body) {
      padding: 0.1875rem 0 0;
    }

    ::slotted(und-side-nav) {
      inline-size: 100%;
    }

    .icon {
      inline-size: 1.25rem;
      block-size: 1.25rem;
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
