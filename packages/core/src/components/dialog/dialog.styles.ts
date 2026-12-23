/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-dialog`. `@und-ui/css` (`.und-dialog`) reads the same
 * custom properties; a parity test keeps the two lists and the computed styles
 * in sync.
 *
 * Surface: no border (the shadow is the edge; forced colours add a 1px
 * border), container radius, surface background, 16px padding, a 400px
 * default width and a 75dvh height cap.
 *
 * Motion: enter over `duration.medium-max` on the standard (enter) curve with
 * scale 0.95 -> 1 and a 16px rise. `motion.dialog-enter` gates it: when that
 * token is 0ms (reduced motion themes, tests) the entry is instant. The scrim
 * appears at once and the dialog closes at once (Astryx); subclasses such as
 * the drawer set their own exit. `@starting-style` drives the entry. The exit keeps the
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
      --_enter: min(
        calc(var(--und-motion-dialog-enter, 310ms) * 100),
        var(--und-duration-medium-max, 550ms)
      );
      /* Astryx closes a dialog at once; drawers and sheets set their own exit. */
      --_exit: 0ms;
      --_spatial: var(--und-motion-spatial, 1);
      --_shift: calc(16px * var(--_spatial));
      --_scale: calc(1 - 0.05 * var(--_spatial));
      --_width: 25rem;

      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      inline-size: min(var(--und-dialog-width, var(--_width)), calc(100vw - 2rem));
      max-inline-size: calc(100vw - 2rem);
      max-block-size: min(var(--und-dialog-max-height, 75dvh), calc(100dvh - 2rem));
      margin: auto;
      padding: 0;
      overflow: hidden;
      border: 0 solid transparent;
      border-radius: var(--und-dialog-radius, var(--und-radius-container, 12px));
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #1b1d26);
      box-shadow: var(--und-shadow-3, 0 4px 8px #13151f0f, 0 12px 24px #13151f1f);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: 1.4286;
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

    /* Inline preview: a surface in the page flow, no top layer, no motion. */
    :host([inline]) .dialog {
      position: relative;
      inset: auto;
      z-index: auto;
      margin: 0;
      transition: none;
    }

    :host(:not([variant='alert'])) .description {
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: 1.4286;
    }

    :host([size='sm']) .dialog {
      --_width: 20rem;
    }

    :host([size='lg']) .dialog {
      --_width: 40rem;
    }

    :host([size='full']) .dialog,
    :host([variant='fullscreen']) .dialog {
      --_spatial: 0;

      inline-size: 100vw;
      max-inline-size: 100vw;
      block-size: 100dvh;
      max-block-size: 100dvh;
      padding-block: env(safe-area-inset-top, 0) env(safe-area-inset-bottom, 0);
      padding-inline: env(safe-area-inset-left, 0) env(safe-area-inset-right, 0);
      border: 0;
      border-radius: 0;
    }

    /* Bottom sheet presentation (Astryx BottomSheet): full width up to 40rem at the
       bottom edge, container-radius top corners, hairline top and side edges, a 24px
       grab zone with a 36x4px handle, rising from below. */
    .dialog.sheet {
      --_shift: calc(100% * var(--_spatial));
      --_scale: 1;

      inline-size: 100%;
      max-inline-size: min(100%, var(--und-bottom-sheet-max-width, 40rem));
      block-size: var(--und-dialog-sheet-height, auto);
      max-block-size: min(92dvh, 100dvh);
      margin-block: auto 0;
      margin-inline: auto;
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-block-end: 0;
      border-start-start-radius: var(--und-bottom-sheet-radius, var(--und-radius-container, 12px));
      border-start-end-radius: var(--und-bottom-sheet-radius, var(--und-radius-container, 12px));
      border-end-start-radius: 0;
      border-end-end-radius: 0;
      padding-block-end: env(safe-area-inset-bottom, 0);
    }

    .grab {
      display: grid;
      flex: none;
      place-items: center;
      min-block-size: var(--und-space-6, 1.5rem);
    }

    .handle {
      inline-size: 2.25rem;
      block-size: var(--und-space-1, 0.25rem);
      border-radius: var(--und-radius-full, 9999px);
      background: var(--und-border-strong, #8b90a0);
    }

    .sheet .header {
      padding-block-start: 0;
    }

    /* The actions follow the content, as in a sheet's stack. */
    .sheet .body {
      flex: 0 1 auto;
    }

    .header {
      display: flex;
      gap: var(--und-space-3, 0.75rem);
      align-items: start;
      padding-block: var(--und-space-2, 0.5rem) 0;
      padding-inline: var(--und-space-4, 1rem);
    }

    :host([variant='alert']) .header {
      padding-block-start: calc(var(--und-space-4, 1rem) - 2px);
    }

    .header-end {
      display: flex;
      flex: none;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      align-self: center;
    }

    .title {
      flex: 1 1 auto;
      min-inline-size: 0;
      /* Centred on the 32px close button, which bleeds 8px above the row (Astryx). */
      margin: 2px 0 0;
      font-size: 1.25rem;
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: 1.75rem;
    }

    /* Without the close button the title row keeps its 32px rhythm (Astryx). */
    :host(:not([variant='alert'])) .header:not(:has(.close)) .title {
      margin-block-end: 2px;
    }

    /* label-hidden: the title names the dialog for assistive tech only. */
    :host([label-hidden]) .title {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    :host([label-hidden]) .header:not(:has(.close)) {
      padding-block: 0;
    }

    :host([label-hidden]) .close {
      margin-inline-start: auto;
    }

    :host([label-hidden]) .body {
      padding-block-start: var(--und-space-4, 1rem);
    }

    /* As a sheet the 24px grab zone is the block-start inset. */
    :host([label-hidden]) .sheet .body {
      padding-block-start: 0;
    }

    /* Programmatic fallback target (tabindex -1), not an interactive control. */
    .title:focus {
      outline: none;
    }

    .description {
      margin: 0;
      padding-inline: var(--und-space-4, 1rem);
      color: var(--und-fg-muted, #4b5060);
    }

    .body {
      flex: 1 1 auto;
      min-block-size: 0;
      padding-block: var(--und-space-2, 0.5rem) 0;
      padding-inline: var(--und-space-4, 1rem);
      overflow: auto;
      overscroll-behavior: contain;
    }

    .body:has(+ [hidden]) {
      padding-block-end: var(--und-space-4, 1rem);
    }

    :host([header-divider]) .body {
      margin-block-start: var(--und-space-3, 0.75rem);
      padding-block-start: var(--und-space-4, 1rem);
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
    }

    :host([variant='alert']) .body {
      padding-block-start: 0;
    }

    .footer {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: flex-end;
      padding: var(--und-space-4, 1rem);
    }

    [hidden] {
      display: none;
    }

    .close {
      display: inline-grid;
      flex: none;
      place-items: center;
      inline-size: 2rem;
      block-size: var(--und-size-element-md, 2rem);
      margin-block: 0;
      margin-inline-end: calc(-1 * var(--und-space-2, 0.5rem));
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-element, 8px);
      background: transparent;
      color: var(--und-fg-default, #1b1d26);
      cursor: pointer;
    }

    .close:hover {
      background: var(--und-bg-muted, #eef0f5);
    }

    .close:active {
      background: var(--und-bg-hover, #e4e6ee);
    }

    .close:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .close svg {
      inline-size: var(--und-size-icon-sm, 1rem);
      block-size: var(--und-size-icon-sm, 1rem);
    }

    @media (pointer: coarse) {
      .close {
        inline-size: var(--und-target-min-coarse, 44px);
        block-size: var(--und-target-min-coarse, 44px);
        margin-block: -6px;
      }
    }

    @media (max-width: 40rem) {
      :host([variant='alert']) .footer {
        flex-direction: column;
        align-items: stretch;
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
        border: 1px solid CanvasText;
      }

      :host([size='full']) .dialog,
      :host([variant='fullscreen']) .dialog {
        border: 0;
      }

      .close:focus-visible {
        outline-color: Highlight;
      }

      .handle {
        background: CanvasText;
      }
    }
  }
`;
