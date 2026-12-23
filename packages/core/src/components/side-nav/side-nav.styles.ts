/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-side-nav`, `und-side-nav-section`,
 * `und-side-nav-heading` and `und-side-nav-item`. `@und-ui/css`
 * (`.und-side-nav`) reads the same custom properties; a parity test keeps the
 * two lists in sync.
 */
export const sideNavStyles = css`
  @layer und.components {
    :host {
      display: block;
      box-sizing: border-box;
      inline-size: var(--und-side-nav-width, 16.25rem);
      transition: inline-size var(--und-duration-fast, 120ms) ease;
    }

    :host([collapsed]) {
      inline-size: var(--und-side-nav-rail-width, 3rem);
    }

    /* Inside a drawer (und-app-shell on narrow layouts) the nav fills the
       panel and the drawer header shows the title heading. */
    :host([in-drawer]) {
      inline-size: 100%;
    }

    :host([in-drawer]) ::slotted(und-side-nav-heading[variant='title']) {
      display: none;
    }

    :host([hidden]) {
      display: none;
    }

    .nav {
      display: flex;
      flex-direction: column;
      gap: var(--und-side-nav-gap, 0.125rem);
      box-sizing: border-box;
      block-size: 100%;
      padding: var(--und-side-nav-padding, 0.5rem);
    }

    .list {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      gap: var(--und-side-nav-gap, 0.125rem);
      min-block-size: 0;
      overflow-y: auto;
    }

    :host([collapsed]) .list {
      overflow: visible;
    }

    .toggle {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      align-self: flex-end;
      box-sizing: border-box;
      min-block-size: var(--und-target-min, 24px);
      min-inline-size: var(--und-target-min, 24px);
      padding: 0.375rem;
      border: 0;
      border-radius: var(--und-radius-control, 6px);
      background: transparent;
      color: var(--und-fg-muted, #4a5059);
      cursor: pointer;
    }

    :host([collapsed]) .toggle {
      align-self: center;
    }

    .toggle:hover {
      color: var(--und-fg-default, #1a1d21);
    }

    .toggle:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    .toggle svg {
      inline-size: 1.25em;
      block-size: 1.25em;
      transition: transform var(--und-duration-fast, 120ms) ease;
    }

    :host([collapsed]) .toggle svg {
      transform: scaleX(-1);
    }

    :host(:dir(rtl)) .toggle svg {
      transform: scaleX(-1);
    }

    :host(:dir(rtl)[collapsed]) .toggle svg {
      transform: none;
    }

    @media (pointer: coarse) {
      .toggle {
        min-block-size: var(--und-target-min-coarse, 44px);
        min-inline-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host,
      .toggle svg {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .toggle {
        color: ButtonText;
      }

      .toggle:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;

export const sideNavItemStyles = css`
  @layer und.components {
    :host {
      position: relative;
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .link {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      inline-size: 100%;
      min-block-size: var(--und-side-nav-item-height, var(--und-size-element-md, 2rem));
      min-inline-size: var(--und-target-min, 24px);
      margin: 0;
      padding-block: 0;
      padding-inline: var(--und-side-nav-item-padding-inline, var(--und-space-2, 0.5rem));
      border: 0;
      border-radius: var(--und-side-nav-item-radius, var(--und-radius-element, 0.5rem));
      background: transparent;
      color: var(--und-fg-default, #1a1d21);
      font: inherit;
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-side-nav-font-weight, 400);
      line-height: var(--und-text-body-md-lh, 1.4286);
      text-align: start;
      text-decoration: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition:
        color var(--und-duration-fast, 120ms) ease,
        background-color var(--und-duration-fast, 120ms) ease;
    }

    .link:hover {
      background: var(--und-side-nav-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
      color: var(--und-fg-default, #1a1d21);
    }

    /* Pressed is a step darker than hover (Astryx overlay-pressed). */
    .link:active {
      background: var(--und-side-nav-pressed-bg, var(--und-bg-pressed, rgb(0 0 0 / 10%)));
    }

    :host([current]) .link {
      background: var(--und-side-nav-selected-bg, var(--und-bg-muted, rgb(0 0 0 / 6%)));
      color: var(--und-fg-default, #1a1d21);
      font-weight: var(--und-side-nav-selected-font-weight, 600);
    }

    /* The ring sits outside the item, as on every other control. */
    .link:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 3px);
    }

    :host([current]) .has-selected slot[name='icon'],
    :host(:not([current])) slot[name='selected-icon'],
    .icon:not(.has-selected) slot[name='selected-icon'] {
      display: none;
    }

    :host([disabled]) .link {
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .icon {
      --und-icon-size: var(--und-size-icon-sm, 1rem);

      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: 1.25em;
      block-size: 1.25em;
    }

    .icon[hidden] {
      display: none;
    }

    :host(:not([current])) .icon {
      color: color-mix(in srgb, var(--und-fg-default, #000) 58%, transparent);
    }

    .label {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }

    .end {
      display: inline-flex;
      flex: none;
      align-items: center;
    }

    /* Collapsed rail: the label stays in the accessibility tree, hidden visually. */
    :host([rail]) .link {
      justify-content: center;
      padding-inline: 0;
    }

    :host([rail]) .label,
    :host([rail]) .end {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .tip {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: calc(100% + 0.5rem);
      z-index: 1;
      display: none;
      max-inline-size: 16rem;
      padding: 0.25rem 0.5rem;
      border-radius: var(--und-radius-control, 6px);
      background: var(--und-fg-default, #1a1d21);
      color: var(--und-bg-surface, #fff);
      font-size: 0.875rem;
      line-height: 1.4;
      white-space: nowrap;
      pointer-events: none;
      transform: translateY(-50%);
    }

    :host([rail]:not([data-tip-dismissed])) .link:hover ~ .tip,
    :host([rail]:not([data-tip-dismissed])) .link:focus-visible ~ .tip {
      display: block;
    }

    @media (pointer: coarse) {
      .link {
        min-block-size: max(
          var(--und-side-nav-item-height, 2.5rem),
          var(--und-target-min-coarse, 44px)
        );
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .link {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .link {
        color: LinkText;
      }

      :host([current]) .link {
        background: Highlight;
        color: HighlightText;
      }

      .link:focus-visible {
        outline-color: Highlight;
      }

      :host([disabled]) .link {
        color: GrayText;
        opacity: 1;
      }

      .tip {
        border: 1px solid CanvasText;
        background: Canvas;
        color: CanvasText;
      }
    }
  }
`;

export const sideNavSectionStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .toggle {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      inline-size: 100%;
      min-block-size: var(--und-side-nav-item-height, var(--und-size-element-md, 2rem));
      min-inline-size: var(--und-target-min, 24px);
      margin: 0;
      padding-block: 0;
      padding-inline: var(--und-side-nav-item-padding-inline, var(--und-space-2, 0.5rem));
      border: 0;
      border-radius: var(--und-side-nav-item-radius, var(--und-radius-element, 0.5rem));
      background: transparent;
      color: var(--und-fg-default, #1a1d21);
      font: inherit;
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-side-nav-font-weight, 400);
      line-height: var(--und-text-body-md-lh, 1.4286);
      text-align: start;
      cursor: pointer;
    }

    .toggle:hover {
      background: var(--und-side-nav-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
      color: var(--und-fg-default, #1a1d21);
    }

    .toggle:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    .icon {
      --und-icon-size: var(--und-size-icon-sm, 1rem);

      display: inline-flex;
      flex: none;
      inline-size: 1.25em;
      block-size: 1.25em;
    }

    .icon[hidden] {
      display: none;
    }

    .icon {
      color: color-mix(in srgb, var(--und-fg-default, #000) 58%, transparent);
    }

    .label {
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .chevron {
      flex: none;
      inline-size: 1em;
      block-size: 1em;
      transform: rotate(90deg);
      transition: transform var(--und-duration-fast, 120ms) ease;
    }

    :host([expanded]) .chevron {
      transform: rotate(-90deg);
    }

    .panel {
      display: flex;
      flex-direction: column;
      gap: 0;
      margin-block-start: 0;
      padding-inline-start: var(--und-side-nav-nested-indent, 1.5rem);
    }

    .panel[hidden] {
      display: none;
    }

    :host([rail]) .label,
    :host([rail]) .chevron {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      overflow: hidden;
      clip-path: inset(50%);
    }

    :host([rail]) .toggle {
      justify-content: center;
      padding-inline: 0;
    }

    @media (pointer: coarse) {
      .toggle {
        min-block-size: max(
          var(--und-side-nav-item-height, 2.5rem),
          var(--und-target-min-coarse, 44px)
        );
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .chevron {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .toggle {
        color: ButtonText;
      }

      .toggle:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;

export const sideNavHeadingStyles = css`
  @layer und.components {
    :host {
      display: block;
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-side-nav-item-padding-inline, var(--und-space-2, 0.5rem));
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-label-sm-size, 0.75rem);
      font-weight: 600;
      line-height: var(--und-text-caption-lh, 1.6667);
      margin-block: calc(var(--und-space-2, 0.5rem) - 2px) -2px;
    }

    :host([hidden]),
    :host([rail]) {
      display: none;
    }

    /* Until und-popover loads (on first use), the menu stays hidden. */
    und-popover:not(:defined) {
      display: none;
    }

    :host([first-group]) {
      margin-block-start: 0;
    }

    /* A blank gap that sets a trailing group (help, settings) apart. */
    :host([variant='spacer']) {
      display: block;
      block-size: 0;
      margin-block: calc(var(--und-space-3, 0.75rem) + 2px) -2px;
      padding: 0;
    }

    :host([variant='title']) {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-block-size: var(--und-size-element-md, 2rem);
      margin-block: 0 calc(var(--und-space-4, 1rem) - 2px);
      padding: 0;
      color: var(--und-fg-default, #000);
      font-size: var(--und-type-large-size, 1.0625rem);
      font-weight: var(--und-type-large-weight, 600);
      line-height: var(--und-type-large-leading, 1.4118);
    }

    :host([variant='title']) .body {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      min-inline-size: 0;
    }

    :host([variant='title']) .row {
      display: flex;
      align-items: center;
      gap: var(--und-space-1, 0.25rem);
    }

    :host([variant='title'][subheading]) {
      min-block-size: 3rem;
    }

    .sub {
      color: var(--und-fg-muted, #474747);
      font-size: var(--und-text-label-sm-size, 0.75rem);
      font-weight: 400;
      line-height: 1.6667;
    }

    .menu-button {
      display: inline-grid;
      flex: none;
      place-items: center;
      inline-size: var(--und-size-element-sm, 1.75rem);
      block-size: var(--und-size-element-sm, 1.75rem);
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-element, 0.625rem);
      background: transparent;
      color: color-mix(in srgb, var(--und-fg-default, #000) 58%, transparent);
      cursor: pointer;
    }

    .menu-button:hover {
      background: var(--und-bg-hover, rgb(0 0 0 / 5%));
    }

    .menu-button:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    /* A 14px chevron with a 2px stroke in the 28px button (Astryx). */
    .menu-button svg {
      inline-size: 0.875rem;
      block-size: 0.875rem;
      stroke-width: 2;
    }

    /* An unsized title icon draws at 20px, as Astryx's default Icon. */
    :host([variant='title']) ::slotted(und-icon[slot='icon']:not([size])) {
      --und-icon-size: var(--und-size-icon-md, 1.25rem);
    }

    @media (forced-colors: active) {
      :host {
        color: CanvasText;
      }
    }
  }
`;
