import { css } from 'lit';

/**
 * Shadow styles for `und-tab-menu`. It matches `und-tabs` (same indicator,
 * height and colours) for links that go to other pages. `@und-ui/css`
 * (`.und-tab-menu`) reads the same custom properties; a parity test keeps the
 * two lists in sync.
 */
export const tabMenuStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .list {
      display: flex;
      gap: var(--und-tab-menu-gap, 0.25rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      overflow-x: auto;
    }

    :host([orientation='vertical']) .list {
      flex-direction: column;
      border-block-end: 0;
      border-inline-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      overflow: visible;
    }

    ::slotted(a) {
      --_indicator: transparent;

      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      gap: 0.5em;
      align-items: center;
      justify-content: center;
      min-block-size: var(--und-tab-menu-height, 2.5rem);
      min-inline-size: var(--und-target-min, 24px);
      margin-block-end: calc(-1 * var(--und-border-width, 1px));
      padding-block: 0;
      padding-inline: var(--und-tab-menu-padding-inline, 1rem);
      border-block-end: var(--und-tab-menu-indicator-width, 2px) solid var(--_indicator);
      color: var(--und-fg-muted, #5b616e);
      font-weight: var(--und-tab-menu-font-weight, 600);
      line-height: 1.5;
      text-decoration: none;
      white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
      transition:
        color var(--und-duration-fast, 120ms) ease,
        border-color var(--und-duration-fast, 120ms) ease;
    }

    :host([orientation='vertical']) ::slotted(a) {
      justify-content: flex-start;
      margin-block-end: 0;
      margin-inline-end: calc(-1 * var(--und-border-width, 1px));
      border-block-end-width: 0;
      border-inline-end: var(--und-tab-menu-indicator-width, 2px) solid var(--_indicator);
    }

    ::slotted(a:hover) {
      color: var(--und-fg-default, #1b1d22);
    }

    ::slotted(a[aria-current]:not([aria-current='false'])) {
      --_indicator: var(--und-tab-menu-indicator-color, var(--und-accent-solid, #504bf2));

      color: var(--und-fg-default, #1b1d22);
    }

    ::slotted(a:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    ::slotted(a[aria-disabled='true']) {
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    @media (pointer: coarse) {
      ::slotted(a) {
        min-block-size: max(var(--und-tab-menu-height, 2.5rem), var(--und-target-min-coarse, 44px));
      }
    }

    @media (prefers-reduced-motion: reduce) {
      ::slotted(a) {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      ::slotted(a) {
        --_indicator: Canvas;

        color: LinkText;
      }

      ::slotted(a[aria-current]:not([aria-current='false'])) {
        --_indicator: Highlight;

        border-block-end-width: calc(var(--und-tab-menu-indicator-width, 2px) * 2);
      }

      :host([orientation='vertical']) ::slotted(a[aria-current]:not([aria-current='false'])) {
        border-block-end-width: 0;
        border-inline-end-width: calc(var(--und-tab-menu-indicator-width, 2px) * 2);
      }

      ::slotted(a:focus-visible) {
        outline-color: Highlight;
      }

      ::slotted(a[aria-disabled='true']) {
        color: GrayText;
        opacity: 1;
      }
    }
  }
`;
