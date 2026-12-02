import { css } from 'lit';

/**
 * Shadow styles for `und-top-nav`, `und-top-nav-item` and `und-top-nav-menu`.
 * `@und-ui/css` (`.und-top-nav`) reads the same custom properties; a parity
 * test keeps the two lists in sync.
 */
export const topNavStyles = css`
  @layer und.components {
    :host {
      display: block;
      position: relative;
    }

    :host([hidden]) {
      display: none;
    }

    .list {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-top-nav-gap, 0.25rem);
      align-items: center;
      margin: 0;
      padding: 0;
      list-style: none;
    }
  }
`;

/** Shared look of a top-level link or disclosure button. */
const control = `
      box-sizing: border-box;
      display: inline-flex;
      gap: 0.4em;
      align-items: center;
      min-block-size: var(--und-top-nav-item-height, 2.5rem);
      min-inline-size: var(--und-target-min, 24px);
      padding-block: 0;
      padding-inline: var(--und-top-nav-item-padding-inline, 0.75rem);
      border: 0;
      border-block-end: var(--und-top-nav-indicator-width, 2px) solid var(--_indicator);
      border-radius: 0;
      background: transparent;
      color: var(--und-fg-muted, #4a5059);
      font: inherit;
      font-weight: var(--und-top-nav-font-weight, 600);
      line-height: 1.5;
      text-decoration: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
`;

const controlStates = `
    .control:hover {
      color: var(--und-fg-default, #1a1d21);
    }

    .control:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    @media (pointer: coarse) {
      .control {
        min-block-size: var(--und-target-min-coarse, 44px);
        min-inline-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .control {
        color: LinkText;
      }

      .control[aria-current] {
        border-block-end-color: Highlight;
      }

      .control:focus-visible {
        outline-color: Highlight;
      }
    }
`;

export const topNavItemStyles = css`
  @layer und.components {
    :host {
      --_indicator: transparent;

      display: inline-flex;
    }

    :host([hidden]) {
      display: none;
    }

    :host([current]) {
      --_indicator: var(--und-top-nav-indicator-color, var(--und-accent-solid, #504bf2));
    }

    .control {${control}}

    .control[aria-current] {
      color: var(--und-fg-default, #1a1d21);
    }

    ${controlStates}
  }
`;

export const topNavMenuStyles = css`
  @layer und.components {
    :host {
      --_indicator: transparent;

      position: relative;
      display: inline-flex;
    }

    :host([hidden]) {
      display: none;
    }

    /* A mega panel spans the navigation bar, not its own button. */
    :host([variant='mega']) {
      position: static;
    }

    :host([open]) {
      --_indicator: var(--und-top-nav-indicator-color, var(--und-accent-solid, #504bf2));
    }

    .control {${control}}

    :host([open]) .control {
      color: var(--und-fg-default, #1a1d21);
    }

    .chevron {
      inline-size: 1em;
      block-size: 1em;
      transition: transform var(--und-duration-fast, 120ms) ease;
    }

    :host([open]) .chevron {
      transform: rotate(180deg);
    }

    ${controlStates}

    .panel {
      box-sizing: border-box;
      position: absolute;
      inset-block-start: 100%;
      inset-inline-start: 0;
      z-index: var(--und-z-dropdown, 10);
      min-inline-size: var(--und-top-nav-panel-min-width, 14rem);
      max-inline-size: 100vw;
      padding: var(--und-top-nav-panel-padding, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-top-nav-panel-radius, var(--und-shape-popover, 0.5rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1a1d21);
      box-shadow: var(--und-shadow-2, 0 2px 4px #13151f0f, 0 4px 12px #13151f1a);
    }

    .panel[hidden] {
      display: none;
    }

    .body {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    :host([variant='mega']) .panel {
      inset-inline: 0;
      inline-size: auto;
      padding: var(--und-top-nav-mega-padding, 1.5rem);
    }

    :host([variant='mega']) .layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--und-top-nav-mega-gap, 1.5rem);
    }

    :host([variant='mega']) .body {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(var(--und-top-nav-mega-column-min, 12rem), 1fr));
      gap: var(--und-top-nav-mega-gap, 1.5rem);
    }

    .featured {
      display: none;
    }

    :host([variant='mega']) .featured.has-content {
      display: block;
      padding: var(--und-top-nav-mega-padding, 1.5rem);
      border-radius: var(--und-top-nav-panel-radius, var(--und-shape-popover, 0.5rem));
      background: var(--und-bg-subtle, #f3f4f7);
    }

    @media (min-width: 48em) {
      :host([variant='mega']) .layout.has-featured {
        grid-template-columns: minmax(0, 1fr) var(--und-top-nav-featured-width, 16rem);
      }
    }

    ::slotted(a) {
      display: flex;
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      padding-block: 0.25rem;
      padding-inline: 0.5rem;
      border-radius: 0.25rem;
      color: var(--und-fg-default, #1a1d21);
      text-decoration: none;
    }

    ::slotted(a:hover) {
      background: var(--und-bg-subtle, #f3f4f7);
    }

    ::slotted(a:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    ::slotted(a[aria-current]) {
      font-weight: var(--und-top-nav-font-weight, 600);
      text-decoration: underline;
    }

    @media (pointer: coarse) {
      ::slotted(a) {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .chevron {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .panel {
        border-color: CanvasText;
      }

      ::slotted(a) {
        color: LinkText;
      }

      ::slotted(a:focus-visible) {
        outline-color: Highlight;
      }
    }
  }
`;
