import { css } from 'lit';

/**
 * Shadow styles for `und-dialog`. `@und-ui/css` (`.und-dialog`) reads the same
 * custom properties; a parity test keeps the two lists and the computed styles
 * in sync.
 *
 * Motion (research 02, section 4): enter at `motion.dialog-enter` with scale
 * 0.96 -> 1 and an 8px rise; the scrim fades at `motion.scrim`; exit at
 * `motion.dialog-exit`. `@starting-style` drives the entry. The exit keeps the
 * dialog in the top layer with `overlay` + `allow-discrete`, so it only runs
 * where `overlay` is supported; elsewhere the dialog closes instantly.
 * Reduced motion removes the movement and keeps at most a short cross-fade.
 */
export const dialogStyles = css`
  @layer und.components {
    :host {
      display: contents;
    }

    :host([hidden]) {
      display: none;
    }

    .dialog {
      --_enter: var(--und-motion-dialog-enter, 310ms);
      --_exit: var(--und-motion-dialog-exit, 217ms);
      --_spatial: var(--und-motion-spatial, 1);
      --_shift: calc(8px * var(--_spatial));
      --_scale: calc(1 - 0.04 * var(--_spatial));
      --_width: 32rem;

      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      inline-size: min(var(--und-dialog-width, var(--_width)), calc(100vw - 2rem));
      max-inline-size: calc(100vw - 2rem);
      max-block-size: calc(100dvh - 2rem);
      margin: auto;
      padding: 0;
      overflow: hidden;
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-dialog-radius, var(--und-shape-dialog, 1rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1b1d26);
      box-shadow: var(--und-shadow-4, 0 8px 16px #13151f14, 0 24px 48px #13151f29);
      font: inherit;
      line-height: var(--und-line-height-body, 1.5);
      opacity: 1;
      transform: none;
      transition:
        opacity var(--_enter) var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
        transform var(--_enter) var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    .dialog:not([open]) {
      display: none;
      opacity: 0;
      transform: translateY(var(--_shift)) scale(var(--_scale));
    }

    @starting-style {
      .dialog[open] {
        opacity: 0;
        transform: translateY(var(--_shift)) scale(var(--_scale));
      }
    }

    .dialog::backdrop {
      background: var(--und-bg-overlay, #0b0d1673);
      opacity: 1;
      transition: opacity var(--und-motion-scrim, 175ms) linear;
    }

    @starting-style {
      .dialog[open]::backdrop {
        opacity: 0;
      }
    }

    @supports (overlay: auto) {
      .dialog:not([open]) {
        transition:
          opacity var(--_exit) var(--und-motion-ease-exit, cubic-bezier(0.3, 0, 0.6, 0.6)),
          transform var(--_exit) var(--und-motion-ease-exit, cubic-bezier(0.3, 0, 0.6, 0.6)),
          display var(--_exit) allow-discrete,
          overlay var(--_exit) allow-discrete;
      }

      .dialog:not([open])::backdrop {
        opacity: 0;
        transition:
          opacity var(--_exit) linear,
          display var(--_exit) allow-discrete,
          overlay var(--_exit) allow-discrete;
      }
    }

    :host([size='sm']) .dialog {
      --_width: 24rem;
    }

    :host([size='lg']) .dialog {
      --_width: 48rem;
    }

    :host([size='full']) .dialog {
      inline-size: 100vw;
      max-inline-size: 100vw;
      block-size: 100dvh;
      max-block-size: 100dvh;
      border: 0;
      border-radius: 0;
    }

    .header {
      display: flex;
      gap: var(--und-space-3, 0.75rem);
      align-items: start;
      padding-block: var(--und-space-5, 1.25rem) 0;
      padding-inline: var(--und-space-6, 1.5rem);
    }

    .title {
      flex: 1 1 auto;
      margin: 0;
      font-size: 1.25rem;
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: 1.4;
    }

    .title:focus {
      outline: none;
    }

    .description {
      margin: 0;
      padding-block-start: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-6, 1.5rem);
      color: var(--und-fg-muted, #4b5060);
    }

    .body {
      flex: 1 1 auto;
      min-block-size: 0;
      padding-block: var(--und-space-4, 1rem);
      padding-inline: var(--und-space-6, 1.5rem);
      overflow: auto;
      overscroll-behavior: contain;
    }

    .footer {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-2, 0.5rem);
      justify-content: flex-end;
      padding-block: 0 var(--und-space-5, 1.25rem);
      padding-inline: var(--und-space-6, 1.5rem);
    }

    [hidden] {
      display: none;
    }

    .close {
      display: inline-grid;
      flex: none;
      place-items: center;
      inline-size: 2rem;
      block-size: 2rem;
      margin-block-start: -0.25rem;
      margin-inline-end: -0.5rem;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control, 0.375rem);
      background: transparent;
      color: var(--und-fg-muted, #4b5060);
      cursor: pointer;
    }

    .close:hover {
      background: var(--und-bg-muted-hover, #e4e6ee);
      color: var(--und-fg-default, #1b1d26);
    }

    .close:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .close svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
    }

    @media (pointer: coarse) {
      .close {
        inline-size: var(--und-target-min-coarse, 44px);
        block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .dialog {
        --_enter: var(--und-motion-crossfade, 0ms);
        --_exit: var(--und-motion-crossfade, 0ms);
        --_spatial: 0;
      }
    }

    @media (forced-colors: active) {
      .dialog {
        border-color: CanvasText;
      }

      .close:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
