import { css } from 'lit';

/**
 * Shadow styles for `und-alert`. `@und-ui/css` (`.und-alert`) reads the same
 * custom properties; a parity test keeps the two lists in sync.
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
      --_bg: var(--und-status-info-bg, #e8f1fd);
      --_border: var(--und-status-info-border, #8db4ea);
      --_fg: var(--und-status-info-fg, #0b4f9c);

      box-sizing: border-box;
      display: flex;
      gap: var(--und-alert-gap, 0.75rem);
      align-items: flex-start;
      padding-block: var(--und-alert-padding-block, 0.75rem);
      padding-inline: var(--und-alert-padding-inline, 1rem);
      border: var(--und-border-width, 1px) solid var(--_border);
      border-inline-start-width: var(--und-alert-accent-width, 4px);
      border-radius: var(--und-alert-radius, var(--und-radius-control, 0.375rem));
      background: var(--_bg);
      color: var(--und-fg-default, #1a1d21);
      font-size: var(--und-alert-font-size, 1rem);
      line-height: 1.5;
    }

    :host([tone='success']) .alert {
      --_bg: var(--und-status-success-bg, #e6f4ea);
      --_border: var(--und-status-success-border, #86c49a);
      --_fg: var(--und-status-success-fg, #1b6e35);
    }

    :host([tone='warning']) .alert {
      --_bg: var(--und-status-warning-bg, #fdf3dc);
      --_border: var(--und-status-warning-border, #e0b45a);
      --_fg: var(--und-status-warning-fg, #7a4f00);
    }

    :host([tone='danger']) .alert {
      --_bg: var(--und-status-danger-bg, #fdecea);
      --_border: var(--und-status-danger-border, #eb9a93);
      --_fg: var(--und-status-danger-fg, #b3261e);
    }

    :host([tone='neutral']) .alert {
      --_bg: var(--und-bg-subtle, #f4f5f7);
      --_border: var(--und-border-subtle, #d5d9de);
      --_fg: var(--und-fg-muted, #4a5059);
    }

    .icon {
      display: inline-flex;
      flex: none;
      align-items: center;
      block-size: 1.5em;
      color: var(--_fg);
    }

    .icon svg {
      inline-size: 1.25em;
      block-size: 1.25em;
    }

    .content {
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .title {
      display: block;
      font-weight: var(--und-alert-title-font-weight, 600);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .actions:not(.empty) {
      margin-block-start: 0.5rem;
    }

    .dismiss {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      min-inline-size: var(--und-target-min, 24px);
      min-block-size: var(--und-target-min, 24px);
      margin: 0;
      margin-inline-start: auto;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control, 0.375rem);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .dismiss:hover {
      background: color-mix(in srgb, var(--_fg) 12%, transparent);
    }

    .dismiss:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .dismiss svg {
      inline-size: 1em;
      block-size: 1em;
    }

    @media (pointer: coarse) {
      .dismiss {
        min-inline-size: var(--und-target-min-coarse, 44px);
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .alert {
        border-color: CanvasText;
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
