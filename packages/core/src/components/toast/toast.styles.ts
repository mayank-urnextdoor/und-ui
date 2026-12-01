import { css } from 'lit';

/**
 * Shadow styles for `und-toast`. Motion (research 02): enter at
 * `motion.toast-enter` from the block-end edge, exit at `motion.toast-exit`.
 * Reduced motion removes the movement.
 */
export const toastStyles = css`
  @layer und.components {
    :host {
      --_spatial: var(--und-motion-spatial, 1);
      --_tone: var(--und-fg-muted, #4b5060);

      box-sizing: border-box;
      display: block;
      inline-size: min(var(--und-toast-width, 22rem), calc(100vw - 2rem));
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-inline-start: 4px solid var(--_tone);
      border-radius: var(--und-toast-radius, var(--und-radius-lg, 0.5rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1b1d26);
      box-shadow: var(--und-shadow-4, 0 8px 16px #13151f14, 0 24px 48px #13151f29);
      font: inherit;
      line-height: var(--und-line-height-body, 1.5);
      unicode-bidi: plaintext;
      touch-action: pan-y;
      opacity: 1;
      translate: var(--_drag, 0) 0;
      transition:
        opacity var(--und-motion-toast-enter, 310ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
        translate var(--und-motion-toast-enter, 310ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @starting-style {
      :host {
        opacity: 0;
        translate: 0 calc(100% * var(--_spatial));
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

    :host([data-closing]) {
      opacity: 0;
      translate: var(--_drag, 0) 0;
      transition:
        opacity var(--und-motion-toast-exit, 217ms)
          var(--und-motion-ease-exit, cubic-bezier(0.3, 0, 0.6, 0.6)),
        translate var(--und-motion-toast-exit, 217ms)
          var(--und-motion-ease-exit, cubic-bezier(0.3, 0, 0.6, 0.6));
    }

    :host([tone='info']) {
      --_tone: var(--und-status-info-solid, #1f4fd1);
    }

    :host([tone='success']) {
      --_tone: var(--und-status-success-solid, #1b6e35);
    }

    :host([tone='warning']) {
      --_tone: var(--und-status-warning-solid, #7a4f00);
    }

    :host([tone='danger']) {
      --_tone: var(--und-status-danger-solid, #b3261e);
    }

    .toast {
      display: flex;
      gap: var(--und-space-3, 0.75rem);
      align-items: start;
      padding: var(--und-space-3, 0.75rem) var(--und-space-4, 1rem);
    }

    .content {
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .title {
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .description {
      color: var(--und-fg-muted, #4b5060);
      font-size: 0.875rem;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-2, 0.5rem);
      margin-block-start: var(--und-space-2, 0.5rem);
    }

    .actions[hidden] {
      display: none;
    }

    ::slotted(button) {
      min-block-size: 2rem;
      padding-block: 0;
      padding-inline: var(--und-space-3, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--und-border-control, #8b90a0);
      border-radius: var(--und-radius-control, 0.375rem);
      background: transparent;
      color: var(--und-fg-default, #1b1d26);
      font: inherit;
      font-size: 0.875rem;
      font-weight: var(--und-font-weight-semibold, 600);
      cursor: pointer;
    }

    ::slotted(button:hover) {
      background: var(--und-bg-muted-hover, #e4e6ee);
    }

    ::slotted(button:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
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
      :host,
      :host([data-closing]) {
        --_spatial: 0;

        transition-duration: var(--und-motion-crossfade, 0ms);
      }
    }

    @media (forced-colors: active) {
      :host {
        border-color: CanvasText;
      }
    }
  }
`;

/** Shadow styles for `und-toaster`: a fixed stack in the top layer. */
export const toasterStyles = css`
  @layer und.components {
    :host {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--und-space-2, 0.5rem);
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
