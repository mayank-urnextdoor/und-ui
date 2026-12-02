import { css } from 'lit';
import { indicLineHeight } from '../shared/indic.js';

/**
 * Shadow styles for `und-text`. `@und-ui/css` (`.und-text`) reads the same
 * custom properties; a parity test keeps the two lists in sync.
 */
export const textStyles = css`
  @layer und.components {
    :host {
      display: inline;
    }

    :host([lines]),
    :host([block]) {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .text {
      --_size: var(--und-text-body-md-size, 1rem);
      --_lh: var(--und-text-body-md-lh, 1.5);
      --_lh-indic: var(--und-text-body-md-lh-indic, 1.75);
      --_color: var(--und-fg-default, #23252c);
      --_weight: var(--und-font-weight-regular, 400);

      color: var(--und-text-color, var(--_color));
      font-size: var(--und-text-font-size, var(--_size));
      font-weight: var(--und-text-font-weight, var(--_weight));
      line-height: var(--_lh);
      overflow-wrap: anywhere;
    }

    .size-inherit {
      --_size: inherit;
      --_lh: inherit;
      --_lh-indic: inherit;
    }

    .size-xs {
      --_size: var(--und-text-label-sm-size, 0.75rem);
      --_lh: var(--und-text-label-sm-lh, 1.25);
      --_lh-indic: var(--und-text-label-sm-lh-indic, 1.5);
    }

    .size-sm {
      --_size: var(--und-text-body-sm-size, 0.875rem);
      --_lh: var(--und-text-body-sm-lh, 1.45);
      --_lh-indic: var(--und-text-body-sm-lh-indic, 1.7);
    }

    .size-lg {
      --_size: var(--und-text-body-lg-size, 1.125rem);
      --_lh: var(--und-text-body-lg-lh, 1.55);
      --_lh-indic: var(--und-text-body-lg-lh-indic, 1.8);
    }

    .weight-medium {
      --_weight: var(--und-font-weight-medium, 500);
    }

    .weight-semibold {
      --_weight: var(--und-font-weight-semibold, 600);
    }

    .weight-bold {
      --_weight: var(--und-font-weight-bold, 700);
    }

    .tone-muted {
      --_color: var(--und-fg-muted, #62646e);
    }

    .tone-subtle {
      --_color: var(--und-fg-subtle, #62646e);
    }

    .tone-accent {
      --_color: var(--und-accent-fg, #4b4dd5);
    }

    .tone-success {
      --_color: var(--und-status-success-fg, #03793c);
    }

    .tone-warning {
      --_color: var(--und-status-warning-fg, #835d02);
    }

    .tone-danger {
      --_color: var(--und-status-danger-fg, #b81e27);
    }

    .clamp {
      display: -webkit-box;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: var(--_lines, 1);
      line-clamp: var(--_lines, 1);
    }

    ${indicLineHeight('.text')}
  }
`;
