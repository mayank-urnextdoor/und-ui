import { css } from 'lit';
import { indicLineHeight } from '../shared/indic.js';

/**
 * Shadow styles for `und-heading`. `@und-ui/css` (`.und-heading`) reads the
 * same custom properties; a parity test keeps the two lists in sync.
 */
export const headingStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .heading {
      --_size: var(--und-text-heading-md-size, 1.375rem);
      --_lh: var(--und-text-heading-md-lh, 1.3);
      --_lh-indic: var(--und-text-heading-md-lh-indic, 1.5);
      --_color: var(--und-fg-default, #23252c);

      margin: 0;
      color: var(--und-heading-color, var(--_color));
      font-family: var(--und-typeface-heading, inherit);
      font-size: var(--und-heading-font-size, var(--_size));
      font-weight: var(--und-heading-font-weight, var(--und-font-weight-semibold, 600));
      line-height: var(--_lh);
      overflow-wrap: anywhere;
      text-wrap: balance;
    }

    :host([tone='muted']) .heading {
      --_color: var(--und-fg-muted, #62646e);
    }

    .size-sm {
      --_size: var(--und-text-heading-sm-size, 1.125rem);
      --_lh: var(--und-text-heading-sm-lh, 1.35);
      --_lh-indic: var(--und-text-heading-sm-lh-indic, 1.55);
    }

    .size-lg {
      --_size: var(--und-text-heading-lg-size, 1.75rem);
      --_lh: var(--und-text-heading-lg-lh, 1.25);
      --_lh-indic: var(--und-text-heading-lg-lh-indic, 1.45);
    }

    .size-xl {
      --_size: var(--und-text-heading-xl-size, 2.125rem);
      --_lh: var(--und-text-heading-xl-lh, 1.18);
      --_lh-indic: var(--und-text-heading-xl-lh-indic, 1.4);
    }

    .size-2xl {
      --_size: var(--und-text-display-lg-size, 2.75rem);
      --_lh: var(--und-text-display-lg-lh, 1.12);
      --_lh-indic: var(--und-text-display-lg-lh-indic, 1.35);
    }

    ${indicLineHeight('.heading')}
  }
`;
