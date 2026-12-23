/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-menu` and its parts. The menu surface is a manual
 * popover in the top layer. Motion: enter at `motion.menu-enter`
 * on the enter curve, rising 4px and scaling 0.95 -> 1 with opacity; it
 * closes at once.
 */
export const menuStyles = css`
  @layer und.components {
    :host {
      display: inline-block;
    }

    :host([hidden]) {
      display: none;
    }

    .menu {
      --_spatial: var(--und-motion-spatial, 1);

      box-sizing: border-box;
      inset: auto;
      min-inline-size: max(var(--und-menu-min-width, 0px), var(--_trigger-width, 0px));
      max-inline-size: calc(100vw - 1rem);
      max-block-size: calc(100dvh - 1rem);
      margin: 0;
      padding: var(--und-space-1, 0.25rem);
      overflow: auto;
      border: var(--und-menu-border-width, 0) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-menu-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1b1d26);
      box-shadow: var(
        --und-menu-shadow,
        var(--und-shadow-1, 0 1px 1px #0000001a, 0 2px 8px #0000001a)
      );
      font: inherit;
      font-size: var(--und-menu-font-size, var(--und-text-body-sm-size, 0.875rem));
      line-height: var(--und-line-height-body, 1.5);
      opacity: 0;
      transform-origin: top center;
    }

    /* A submenu is at least 160px wide, never wider than the viewport. */
    :host([slot='submenu']) .menu {
      min-inline-size: max(var(--und-menu-min-width, 0px), min(10rem, calc(100vw - 1rem)));
    }

    .menu:popover-open {
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
      opacity: 1;
      transition:
        opacity var(--und-motion-menu-enter, 230ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
        transform var(--und-motion-menu-enter, 230ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @starting-style {
      .menu:popover-open {
        opacity: 0;
        transform: translate(0, calc(-4px * var(--_spatial)))
          scale(calc(1 - 0.05 * var(--_spatial)));
      }
    }

    /* The sheet presentation: the sheet is the surface; its content starts
       under the grab band, 4px in from the sides. The title lines up with
       the rows' content edge; the rows are spacious (12px all round, a
       24px label line). */
    .sheet::part(body) {
      padding-block: 0;
      padding-inline: var(--und-space-1, 0.25rem);
    }

    .sheet-title {
      margin-block: 0 var(--und-space-2, 0.5rem);
      margin-inline-start: var(--und-space-3, 0.75rem);
      color: var(--und-fg-default, #1b1d26);
      font-size: var(--und-type-heading-3-size, 1.0625rem);
      font-weight: var(--und-type-heading-3-weight, 700);
      line-height: var(--und-type-heading-3-leading, 1.4118);
    }

    .menu[data-sheet] {
      display: flex;
      flex-direction: column;
      gap: 0;
      min-inline-size: 0;
      max-inline-size: none;
      max-block-size: none;
      padding: 0;
      overflow: visible;
      border: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      opacity: 1;
      transition: none;
    }

    .menu[data-sheet] ::slotted(und-menu-item) {
      gap: var(--und-space-2, 0.5rem);
      min-block-size: var(--und-target-min-coarse, 44px);
      padding-block: var(--und-space-3, 0.75rem);
      padding-inline: var(--und-space-3, 0.75rem);
      line-height: 1.5rem;
      --_description-lh: 1.5;
    }

    @media (prefers-reduced-motion: reduce) {
      .menu,
      .menu:popover-open {
        --_spatial: 0;

        transition-duration: var(--und-motion-crossfade, 0ms);
      }
    }

    @media (forced-colors: active) {
      .menu {
        border-color: CanvasText;
      }
    }
  }
`;

/** Shadow styles for `und-menu-item`. */
export const menuItemStyles = css`
  @layer und.components {
    :host {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-block-size: max(var(--und-size-element-md, 2rem), var(--und-target-min, 24px));
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      border-radius: var(--und-menu-item-radius, var(--und-radius-element, 0.5rem));
      color: var(--und-fg-default, #1b1d26);
      cursor: default;
      user-select: none;
      outline: none;
      transition: background-color var(--und-motion-hover, 95ms)
        var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    :host([hidden]) {
      display: none;
    }

    :host(:hover),
    :host(:focus-visible) {
      background: var(--und-bg-hover, #e4e6ee);
    }

    /* Its own rule: an unsupported :state() must not void the rule above. */
    :host(:state(expanded)) {
      background: var(--und-bg-hover, #e4e6ee);
    }

    :host(:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    /* Disabled rows: the disabled ink, faded as a whole (label, icon, meta) to half
       opacity (#bfbfbf-ish on a light surface). */
    :host([disabled]) {
      color: var(--und-fg-disabled, #8b90a0);
      background: transparent;
      opacity: 0.5;
    }

    .check {
      display: inline-grid;
      flex: none;
      place-items: center;
      inline-size: 1rem;
      block-size: 1rem;
    }

    .check svg,
    .chevron svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    .label {
      flex: 1 1 auto;
    }

    .description {
      display: block;
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-caption-size, 0.75rem);
      /* A sheet row sets a taller line (--_description-lh). */
      line-height: var(--_description-lh, 1.4286);
    }

    :host([variant='destructive']),
    :host([variant='destructive']) .description {
      color: var(--und-status-danger-fg, #b3261e);
    }

    :host([disabled]) .description {
      color: inherit;
    }

    /* No box of its own: an empty hint adds no gap. */
    .end {
      display: contents;
      color: var(--und-fg-muted, #4b5060);
      font-size: 0.875em;
    }

    .chevron {
      display: inline-grid;
      flex: none;
      color: var(--und-fg-muted, #4b5060);
    }

    /* Leading icons read as secondary. */
    ::slotted([slot='start']) {
      flex: none;
      color: var(--und-fg-muted, #4b5060);
    }

    :host([variant='destructive']) ::slotted([slot='start']) {
      color: inherit;
    }

    :host(:dir(rtl)) .chevron {
      transform: scaleX(-1);
    }

    @media (pointer: coarse) {
      :host {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      :host(:focus),
      :host(:hover) {
        background: Highlight;
        color: HighlightText;
        forced-color-adjust: none;
      }

      :host([disabled]) {
        color: GrayText;
      }
    }
  }
`;

/** Shadow styles for `und-menu-group` and `und-menu-separator`. */
export const menuGroupStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    .label {
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-font-weight-regular, 400);
      line-height: 1.25rem;
    }
  }
`;

export const menuSeparatorStyles = css`
  @layer und.components {
    :host {
      display: block;
      block-size: var(--und-border-width, 1px);
      margin-block: var(--und-space-1, 0.25rem);
      background: var(--und-border-subtle, #d9dbe3);
    }

    @media (forced-colors: active) {
      :host {
        background: CanvasText;
      }
    }
  }
`;
