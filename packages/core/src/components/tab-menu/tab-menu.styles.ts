/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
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
      /* The horizontal rail is drawn only with the divider attribute; the transparent
         border keeps the geometry the same. */
      border-block-end: var(--und-border-width, 1px) solid transparent;
      overflow-x: auto;
    }

    :host([divider]) .list {
      border-block-end-color: var(--und-border-subtle, #d4d6dd);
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
      min-block-size: var(--und-tab-menu-height, var(--und-size-element-md, 2rem));
      min-inline-size: var(--und-target-min, 24px);
      margin-block-end: calc(-1 * var(--und-border-width, 1px));
      padding-block: 0;
      padding-inline: var(--und-tab-menu-padding-inline, var(--und-space-3, 0.75rem));
      border-block-end: 0;
      border-radius: var(--und-tab-menu-radius, var(--und-radius-element, 0.5rem));
      background-color: transparent;
      background-image: linear-gradient(var(--_indicator), var(--_indicator));
      background-repeat: no-repeat;
      background-position: center bottom;
      background-size: calc(
          100% - 2 * var(--und-tab-menu-padding-inline, var(--und-space-3, 0.75rem))
        )
        var(--und-tab-menu-indicator-width, 2px);
      color: var(--und-fg-muted, #5b616e);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-weight: var(--und-tab-menu-font-weight, 400);
      line-height: var(--und-text-body-md-lh, 1.4286);
      text-decoration: none;
      white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
      transition:
        color var(--und-duration-fast, 120ms) ease,
        background-color var(--und-duration-fast, 120ms) ease;
    }

    :host([orientation='vertical']) ::slotted(a) {
      justify-content: flex-start;
      margin-block-end: 0;
      margin-inline-end: calc(-1 * var(--und-border-width, 1px));
      background-position: right center;
      background-size: var(--und-tab-menu-indicator-width, 2px) calc(100% - 1rem);
    }

    :host([orientation='vertical']) ::slotted(a:dir(rtl)) {
      background-position: left center;
    }

    ::slotted(a:hover) {
      background-color: var(--und-tab-menu-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
      color: var(--und-fg-default, #1b1d22);
    }

    ::slotted(a:active) {
      background-color: var(--und-tab-menu-pressed-bg, var(--und-bg-pressed, rgb(0 0 0 / 10%)));
    }

    ::slotted(a[aria-current]:not([aria-current='false'])) {
      --_indicator: var(--und-tab-menu-indicator-color, var(--und-accent-solid, #504bf2));

      color: var(--und-fg-default, #1b1d22);
      font-weight: var(--und-tab-menu-selected-font-weight, 600);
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
        min-block-size: max(
          var(--und-tab-menu-height, var(--und-size-element-md, 2rem)),
          var(--und-target-min-coarse, 44px)
        );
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

        border-block-end: calc(var(--und-tab-menu-indicator-width, 2px) * 2) solid Highlight;
      }

      :host([orientation='vertical']) ::slotted(a[aria-current]:not([aria-current='false'])) {
        border-block-end: 0;
        border-inline-end: calc(var(--und-tab-menu-indicator-width, 2px) * 2) solid Highlight;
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
