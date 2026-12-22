/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-toast`. Surface: by default the inverted surface the
 * tooltip also paints (`variant="surface"` is a raised card with a tone
 * stripe), container radius, medium elevation, body text. Slotted content
 * reads the colour scheme of the card's own surface (`data-ink`, set by the
 * element), so an und-button or und-link in a dark card takes dark-scheme
 * colours (Astryx inverts the theme inside the toast). Motion (Astryx): enter
 * and exit fade and drift over `duration-fast` on the enter curve (the toaster
 * sets `--und-toast-drift`); a dismissed card folds its grid row to zero so
 * the stack closes up in step. Reduced motion removes the movement.
 */
export const toastStyles = css`
  @layer und.components {
    :host {
      --_spatial: var(--und-motion-spatial, 1);
      --_tone: currentcolor;
      --_hover: color-mix(in srgb, currentcolor 12%, transparent);

      /* duration-fast (Astryx), gated by motion.toast-enter: 0ms there (reduced-motion themes, tests) is instant. */
      --_dur: min(
        var(--und-duration-fast, 175ms),
        calc(var(--und-motion-toast-enter, 310ms) * 100)
      );
      --_ease: var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));

      box-sizing: border-box;
      display: grid;
      grid-template-rows: 1fr;
      inline-size: min(var(--und-toast-width, 25rem), calc(100vw - 2rem));
      border: 0;
      border-radius: var(--und-toast-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-inverse, #0a1317);
      color: var(--und-fg-inverse, #fff);
      box-shadow: var(--und-shadow-2, 0 1px 2px #0000001a, 0 2px 12px #0000001a);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: 1.4286;
      unicode-bidi: plaintext;
      touch-action: pan-y;
      opacity: 1;
      translate: var(--_drag, 0) 0;
      transition-property: opacity, translate, grid-template-rows, margin-block-end;
      transition-duration: var(--_dur);
      transition-timing-function: var(--_ease);
    }

    /* Slotted controls read the scheme of the card's surface: dark ink on a light card,
       light ink on a dark one (und-button, und-link and text tokens follow). */
    :host([data-ink='dark']) .toast {
      color-scheme: dark;
    }

    :host([data-ink='light']) .toast {
      color-scheme: light;
    }

    @starting-style {
      :host {
        opacity: 0;
        translate: 0 calc(var(--und-toast-drift, var(--und-space-2, 0.5rem)) * var(--_spatial));
      }
    }

    :host([hidden]) {
      display: none;
    }

    :host(:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    :host([data-dragging]) {
      transition: none;
    }

    /* Exit: fade and drift back to the edge while the row folds, so the cards
       behind close up in step (Astryx grid-template-rows 1fr -> 0fr). The toaster
       gap is taken back with a negative end margin. */
    :host([data-closing]) {
      grid-template-rows: 0fr;
      margin-block-end: calc(-1 * var(--und-toast-gap, 0px));
      opacity: 0;
      translate: var(--_drag, 0)
        calc(var(--und-toast-drift, var(--und-space-2, 0.5rem)) * var(--_spatial));
    }

    :host([data-closing]) .toast {
      padding-block: 0;
      overflow: hidden;
    }

    :host([tone='info']:not([variant='surface'])) {
      --_tone: var(--und-status-info-icon, #042f97);
      --und-button-tone-text: var(--und-status-info-fg, #042f97);
      --und-bg-hover: color-mix(in srgb, var(--und-status-info-fg, #042f97) 12%, transparent);

      border: var(--und-border-width, 1px) solid var(--und-status-info-border, #042f97);
      /* The tinted status layer sits on an opaque surface so a floating toast stays legible. */
      background-color: var(--und-bg-raised, #fff);
      background-image: linear-gradient(
        var(--und-status-info-bg, #0082fb33),
        var(--und-status-info-bg, #0082fb33)
      );
      color: var(--und-status-info-fg, #042f97);
    }

    :host([tone='success']:not([variant='surface'])) {
      --_tone: var(--und-status-success-icon, #09441f);
      --und-button-tone-text: var(--und-status-success-fg, #09441f);
      --und-bg-hover: color-mix(in srgb, var(--und-status-success-fg, #09441f) 12%, transparent);

      border: var(--und-border-width, 1px) solid var(--und-status-success-border, #09441f);
      /* The tinted status layer sits on an opaque surface so a floating toast stays legible. */
      background-color: var(--und-bg-raised, #fff);
      background-image: linear-gradient(
        var(--und-status-success-bg, #0b991f33),
        var(--und-status-success-bg, #0b991f33)
      );
      color: var(--und-status-success-fg, #09441f);
    }

    :host([tone='warning']:not([variant='surface'])) {
      --_tone: var(--und-status-warning-icon, #753f07);
      --und-button-tone-text: var(--und-status-warning-fg, #753f07);
      --und-bg-hover: color-mix(in srgb, var(--und-status-warning-fg, #753f07) 12%, transparent);

      border: var(--und-border-width, 1px) solid var(--und-status-warning-border, #753f07);
      /* The tinted status layer sits on an opaque surface so a floating toast stays legible. */
      background-color: var(--und-bg-raised, #fff);
      background-image: linear-gradient(
        var(--und-status-warning-bg, #e2a40033),
        var(--und-status-warning-bg, #e2a40033)
      );
      color: var(--und-status-warning-fg, #753f07);
    }

    /* Danger paints the card in the solid danger colour (Astryx error-inverted). */
    :host([tone='danger']:not([variant='surface'])) {
      --_tone: var(--und-status-danger-on-solid, #fff);
      --und-button-tone-text: var(--und-status-danger-on-solid, #fff);
      --und-bg-hover: color-mix(in srgb, var(--und-status-danger-on-solid, #fff) 12%, transparent);

      background: var(--und-bg-inverse-danger, var(--und-status-danger-solid, #af1320));
      color: var(--und-status-danger-on-solid, #fff);
    }

    :host([variant='surface']) {
      --_tone: var(--und-fg-muted, #4b5060);
      --_hover: var(--und-bg-hover, #e4e6ee);

      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-inline-start: 4px solid var(--_tone);
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1b1d26);
    }

    :host([variant='surface'][tone='info']) {
      --_tone: var(--und-status-info-solid, #1f4fd1);
    }

    :host([variant='surface'][tone='success']) {
      --_tone: var(--und-status-success-solid, #1b6e35);
    }

    :host([variant='surface'][tone='warning']) {
      --_tone: var(--und-status-warning-solid, #7a4f00);
    }

    :host([variant='surface'][tone='danger']) {
      --_tone: var(--und-status-danger-solid, #b3261e);
    }

    .toast {
      min-block-size: 0;
      transition: padding-block var(--_dur) var(--_ease);
      display: flex;
      gap: var(--und-space-3, 0.75rem);
      align-items: start;
      padding: var(--und-space-4, 1rem);
    }

    ::slotted([slot='icon']) {
      flex: none;
      color: var(--_tone);
    }

    .content {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }

    /* A lone message reads as body text (Astryx body); a title over a description is bold. */
    .described .title {
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .description {
      color: inherit;
    }

    :host([variant='surface']) .description {
      color: var(--und-fg-muted, #4b5060);
    }

    .end {
      display: flex;
      flex: none;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      block-size: 1.25rem;
      margin-inline-end: calc(-1 * var(--und-space-1, 0.25rem));
    }

    .actions {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
    }

    .actions[hidden] {
      display: none;
    }

    ::slotted(button) {
      min-block-size: var(--und-toast-control-size, 1.75rem);
      padding-block: 0;
      padding-inline: var(--und-space-2, 0.5rem);
      border: 0;
      border-radius: var(--und-radius-element, 0.5rem);
      background: transparent;
      color: inherit;
      font: inherit;
      font-weight: var(--und-font-weight-semibold, 600);
      white-space: nowrap;
      cursor: pointer;
    }

    ::slotted(button:hover) {
      background: var(--_hover);
    }

    ::slotted(button:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .close {
      display: inline-grid;
      flex: none;
      place-items: center;
      inline-size: var(--und-toast-control-size, 1.75rem);
      block-size: var(--und-toast-control-size, 1.75rem);
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-element, 0.5rem);
      background: transparent;
      color: inherit;
      cursor: pointer;
    }

    .close:hover {
      background: var(--_hover);
    }

    .close:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .close svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    @media (pointer: coarse) {
      .close {
        inline-size: var(--und-target-min-coarse, 44px);
        block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host,
      :host([data-closing]) {
        --_spatial: 0;
        --_dur: var(--und-motion-crossfade, 0ms);
      }
    }

    @media (forced-colors: active) {
      :host {
        border: 1px solid CanvasText;
      }

      ::slotted(button),
      .close {
        border: 1px solid ButtonText;
      }
    }
  }
`;

/** Shadow styles for `und-toaster`: a fixed stack in the top layer. */
export const toasterStyles = css`
  @layer und.components {
    :host {
      --und-toast-drift: var(--und-space-2, 0.5rem);
      --und-toast-gap: var(--und-space-2, 0.5rem);

      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--und-toast-gap);
      inset: auto;
      inset-block-end: 0;
      inset-inline-end: 0;
      max-block-size: 100dvh;
      margin: 0;
      padding: var(--und-space-4, 1rem);
      overflow: visible;
      border: 0;
      background: transparent;
      color: inherit;
      pointer-events: none;
    }

    :host(:not(:popover-open)) {
      display: none;
    }

    :host(:focus-visible) {
      outline: none;
    }

    ::slotted(*) {
      pointer-events: auto;
    }

    :host([placement^='top']) {
      --und-toast-drift: calc(-1 * var(--und-space-2, 0.5rem));

      inset-block: 0 auto;
    }

    :host([placement$='start']) {
      inset-inline: 0 auto;
    }

    :host([placement$='center']) {
      inset-inline: 0;
      align-items: center;
      margin-inline: auto;
    }
  }
`;
