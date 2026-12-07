/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-alert`. `@und-ui/css` (`.und-alert`) reads the same
 * custom properties; a parity test keeps the two lists in sync.
 *
 * Astryx has no Alert: this is its Banner in the `card` container (a rounded,
 * borderless status surface in the muted status colour, text in the matching
 * dark status colour, a 20px icon, a 28px ghost dismiss button).
 */
export const alertStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .alert {
      --_bg: var(--und-status-info-bg, #0082fb33);
      --_fg: var(--und-status-info-fg-strong, var(--und-status-info-fg, #042f97));
      --_accent: var(--und-status-info-solid, #0064e0);

      box-sizing: border-box;
      display: flex;
      gap: var(--und-alert-gap, var(--und-space-3, 0.75rem) var(--und-space-2, 0.5rem));
      align-items: flex-start;
      padding-block: var(--und-alert-padding-block, var(--und-space-3, 0.75rem));
      padding-inline: var(--und-alert-padding-inline, var(--und-space-4, 1rem));
      border: 0 solid var(--_accent);
      border-inline-start-width: var(--und-alert-accent-width, 0);
      border-radius: var(--und-alert-radius, var(--und-radius-xl, 12px));
      background: var(--_bg);
      color: var(--_fg);
      font-size: var(--und-alert-font-size, var(--und-text-body-sm-size, 0.875rem));
      line-height: 1.4286;
    }

    :host([tone='success']) .alert {
      --_bg: var(--und-status-success-bg, #0b991f33);
      --_fg: var(--und-status-success-fg-strong, var(--und-status-success-fg, #09441f));
      --_accent: var(--und-status-success-solid, #0d8626);
    }

    :host([tone='warning']) .alert {
      --_bg: var(--und-status-warning-bg, #e2a40033);
      --_fg: var(--und-status-warning-fg-strong, var(--und-status-warning-fg, #753f07));
      --_accent: var(--und-status-warning-solid, #e9af08);
    }

    :host([tone='danger']) .alert {
      --_bg: var(--und-status-danger-bg, #e3193b33);
      --_fg: var(--und-status-danger-fg-strong, var(--und-status-danger-fg, #7b0210));
      --_accent: var(--und-status-danger-solid, #e3193b);
    }

    :host([tone='neutral']) .alert {
      --_bg: var(--und-bg-muted, #0536590c);
      --_fg: var(--und-fg-default, #0a1317);
      --_accent: var(--und-border-default, #ccd3db);
    }

    .icon {
      display: inline-flex;
      flex: none;
      align-items: center;
      block-size: 1.25rem;
      color: inherit;
    }

    .icon svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
    }

    .content {
      font-weight: var(--und-font-weight-medium, 500);
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }

    /* With a title, the message below it reads as its description. */
    .has-title .content {
      font-weight: var(--und-font-weight-regular, 400);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: 1.6667;
    }

    .title {
      display: block;
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-alert-title-font-weight, var(--und-font-weight-semibold, 600));
      line-height: 1.4286;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      color: var(--und-fg-default, #0a1317);
    }

    .actions:not(.empty) {
      margin-block-start: var(--und-space-2, 0.5rem);
    }

    .dismiss {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      min-inline-size: var(--und-alert-control-size, 28px);
      min-block-size: var(--und-alert-control-size, 28px);
      margin: calc(var(--und-space-2, 0.5rem) - var(--und-space-3, 0.75rem)) 0;
      margin-inline-start: auto;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-lg, 8px);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
      transition: background-color var(--und-duration-fast, 175ms)
        var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @media (hover: hover) {
      .dismiss:hover {
        background-color: var(
          --und-alert-overlay-hover,
          color-mix(in srgb, var(--und-fg-default, #0a1317) 5%, transparent)
        );
      }
    }

    .dismiss:active {
      background-color: var(
        --und-alert-overlay-pressed,
        color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent)
      );
    }

    .dismiss:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
      outline-offset: var(--und-focus-offset, 3px);
    }

    .dismiss svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    @media (pointer: coarse) {
      .dismiss {
        min-inline-size: var(--und-target-min-coarse, 44px);
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .dismiss {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .alert {
        border-color: CanvasText;
        outline: 1px solid CanvasText;
        outline-offset: -1px;
      }

      .icon {
        color: CanvasText;
      }

      .dismiss {
        border: 1px solid ButtonText;
        color: ButtonText;
      }

      .dismiss:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
