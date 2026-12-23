/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-tabs`, `und-tab` and `und-tab-panel`. `@und-ui/css`
 * (`.und-tabs`) reads the same custom properties; a parity test keeps the two
 * lists in sync and compares computed styles.
 */
export const tabsStyles = css`
  @layer und.components {
    :host {
      display: flex;
      flex-direction: column;
    }

    :host([orientation='vertical']) {
      flex-direction: row;
    }

    :host([hidden]) {
      display: none;
    }

    .tablist {
      display: flex;
      flex: none;
      gap: var(--und-tabs-gap, 0.125rem);
      /* The horizontal rail is drawn only with the divider attribute (as Astryx
         hasDivider); the transparent border keeps the geometry the same. */
      border-block-end: var(--und-border-width, 1px) solid transparent;
    }

    :host([divider]) .tablist {
      padding-block-end: var(--und-space-1, 0.25rem);
      border-block-end-color: var(--und-border-subtle, #d4d6dd);
    }

    .strip {
      display: flex;
      flex: 1 1 auto;
      gap: var(--und-tabs-gap, 0.125rem);
      min-inline-size: 0;
    }

    :host([orientation='vertical']) .strip {
      flex-direction: column;
    }

    :host([orientation='vertical']) .tablist {
      flex-direction: column;
      border-block-end: 0;
      border-inline-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
    }

    .actions {
      display: flex;
      align-items: center;
      margin-inline-start: auto;
    }

    :host([layout='fill']) ::slotted(und-tab) {
      flex: 1 1 0;
    }

    :host([size='lg']) ::slotted(und-tab) {
      --und-tabs-tab-height: var(--und-size-element-lg, 2.25rem);
    }

    .panels {
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    :host([orientation='vertical']) .panels {
      padding-inline-start: var(--und-tabs-panel-padding, 1rem);
    }

    :host([orientation='vertical']) ::slotted(und-tab) {
      justify-content: flex-start;
      margin-block-end: 0;
      margin-inline-end: calc(-1 * var(--und-border-width, 1px));
      --_bar-display: none;
      background-position: right center;
      background-size: var(--und-tabs-indicator-width, 2px) calc(100% - 1rem);
    }

    :host([orientation='vertical']) ::slotted(und-tab[selected]) {
      --_vgrad: linear-gradient(
        var(--und-tabs-indicator-color, var(--und-fg-default, #1b1d22)),
        var(--und-tabs-indicator-color, var(--und-fg-default, #1b1d22))
      );
    }

    :host([orientation='vertical']:dir(rtl)) ::slotted(und-tab[selected]) {
      background-position: left center;
    }

    @media (forced-colors: active) {
      :host([orientation='vertical']) ::slotted(und-tab[selected]) {
        border-inline-end: calc(var(--und-tabs-indicator-width, 2px) * 2) solid Highlight;
      }
    }
  }
`;

export const tabStyles = css`
  @layer und.components {
    :host {
      --_indicator: transparent;

      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
      justify-content: center;
      min-block-size: var(--und-tabs-tab-height, var(--und-size-element-md, 2rem));
      min-inline-size: var(--und-target-min, 24px);
      margin-block-end: 0;
      padding-block: 0;
      padding-inline: var(--und-tabs-tab-padding-inline, var(--und-space-3, 0.75rem));
      border-block-end: 0;
      border-radius: var(--und-tabs-tab-radius, var(--und-radius-element, 0.5rem));
      background-color: transparent;
      background-image: var(--_vgrad, none);
      background-repeat: no-repeat;
      background-position: center bottom;
      background-size: calc(
          100% - 2 * var(--und-tabs-tab-padding-inline, var(--und-space-3, 0.75rem))
        )
        var(--und-tabs-indicator-width, 2px);
      color: var(--und-fg-muted, #5b616e);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-weight: var(--und-tabs-font-weight, 400);
      line-height: var(--und-text-body-md-lh, 1.4286);
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
      transition:
        color var(--und-duration-fast, 120ms) ease,
        background-color var(--und-duration-fast, 120ms) ease;
    }

    :host([hidden]) {
      display: none;
    }

    :host {
      position: relative;
    }

    .trigger {
      position: absolute;
      inset: 0;
      margin: 0;
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
    }

    .menu {
      display: contents;
    }

    /* Until und-menu loads (on first use), its items stay hidden. */
    .menu:not(:defined) > :not(.trigger) {
      display: none;
    }

    .indicator {
      position: absolute;
      inset-inline: var(--und-tabs-tab-padding-inline, var(--und-space-3, 0.75rem));
      inset-block-end: -3px;
      block-size: var(--und-tabs-indicator-width, 2px);
      background: var(--_indicator);
      display: var(--_bar-display, block);
      pointer-events: none;
      /* Astryx crossfades the selection line. */
      transition: background-color var(--und-duration-fast, 125ms) var(--und-ease-standard, ease);
    }

    /* The label and a hidden semibold twin share one grid cell, so the tab is
       as wide as its selected label and selection does not shift neighbours. */
    .label {
      display: inline-grid;
      text-align: center;
    }

    .label > slot,
    .sizer {
      display: block;
      grid-area: 1 / 1;
      align-self: center;
    }

    .sizer {
      visibility: hidden;
      pointer-events: none;
      font-weight: var(--und-tabs-selected-font-weight, 600);
    }

    .caret {
      inline-size: 1em;
      block-size: 1em;
      flex: none;
      margin-inline-start: -0.25em;
    }

    ::slotted([slot='icon']),
    ::slotted([slot='selected-icon']) {
      display: inline-flex;
      flex: none;
      inline-size: 1rem;
      block-size: 1rem;
    }

    ::slotted([slot='selected-icon']) {
      display: none;
    }

    :host([selected][has-selected-icon]) ::slotted([slot='icon']) {
      display: none;
    }

    :host([selected]) ::slotted([slot='selected-icon']) {
      display: inline-flex;
    }

    /* Hover adds only the pill; the label keeps its colour (as Astryx). */
    :host(:hover) {
      background-color: var(--und-tabs-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    }

    :host(:active) {
      background-color: var(--und-tabs-pressed-bg, var(--und-bg-pressed, rgb(0 0 0 / 10%)));
    }

    :host([selected]) {
      --_indicator: var(--und-tabs-indicator-color, var(--und-fg-default, #1b1d22));

      color: var(--und-fg-default, #1b1d22);
      font-weight: var(--und-tabs-selected-font-weight, 600);
    }

    /* Ring drawn inside the tab, 2px clear of its edge (Astryx tabFocusRing). */
    :host(:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px) - 2px);
    }

    :host([disabled]) {
      color: var(--und-fg-muted, #5b616e);
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    @media (prefers-reduced-motion: reduce) {
      :host,
      .indicator {
        transition: none;
      }
    }

    @media (pointer: coarse) {
      :host {
        min-block-size: max(
          var(--und-tabs-tab-height, var(--und-size-element-md, 2rem)),
          var(--und-target-min-coarse, 44px)
        );
      }
    }

    @media (forced-colors: active) {
      :host {
        --_indicator: Canvas;

        color: ButtonText;
      }

      /* Selected is not colour alone: a double-width indicator. */
      :host([selected]) {
        --_indicator: Highlight;

        border-block-end: calc(var(--und-tabs-indicator-width, 2px) * 2) solid Highlight;
        color: ButtonText;
      }

      :host(:focus-visible) {
        outline-color: Highlight;
      }

      :host([disabled]) {
        color: GrayText;
        opacity: 1;
      }
    }
  }
`;

export const tabPanelStyles = css`
  @layer und.components {
    :host {
      display: block;
      padding-block: var(--und-tabs-panel-padding, 1rem);
    }

    :host([hidden]) {
      display: none;
    }

    :host(:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    @media (forced-colors: active) {
      :host(:focus-visible) {
        outline-color: Highlight;
      }
    }
  }
`;
