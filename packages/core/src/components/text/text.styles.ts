/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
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

    /* a block host must not leave a strut of the surrounding font behind the inner text */
    :host([block]) .text:not(.clamp) {
      display: block;
    }

    .text {
      --_size: var(--und-text-body-md-size, 1rem);
      --_lh: var(--und-text-body-md-lh, 1.5);
      --_lh-indic: var(--und-text-body-md-lh-indic, 1.75);
      --_color: var(--und-fg-default, #0a1317);
      --_weight: var(--und-font-weight-regular, 400);
      --_family: inherit;

      color: var(--_color);
      font-family: var(--_family);
      font-size: var(--_size);
      font-weight: var(--_weight);
      line-height: var(--_lh);
      overflow-wrap: break-word;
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

    .type-body {
      --_size: var(--und-text-body-sm-size, 0.875rem);
      --_lh: 1.4286;
      --_lh-indic: var(--und-text-body-sm-lh-indic, 1.7);
      --_weight: var(--und-font-weight-regular, 400);
    }

    .type-large {
      --_size: var(--und-type-large-size, 1.0625rem);
      --_lh: var(--und-type-large-leading, 1.4118);
      --_lh-indic: var(--und-text-body-lg-lh-indic, 1.8);
      --_weight: var(--und-type-large-weight, 600);
    }

    .type-label {
      --_size: var(--und-text-label-md-size, 0.875rem);
      --_lh: 1.4286;
      --_lh-indic: var(--und-text-label-md-lh-indic, 1.7);
      --_weight: var(--und-text-label-md-weight, 500);
    }

    .type-supporting {
      --_size: var(--und-text-caption-size, 0.75rem);
      --_lh: 1.6667;
      --_lh-indic: var(--und-text-caption-lh-indic, 1.8);
      --_weight: var(--und-font-weight-regular, 400);
      /* Supporting text defaults to the secondary tone; a tone overrides it. */
      --_color: var(--und-fg-muted, #445564);
    }

    .type-code {
      --_size: var(--und-type-code-size, 0.875rem);
      --_lh: var(--und-type-code-leading, 1.4286);
      --_lh-indic: var(--und-text-code-lh-indic, 1.7);
      --_weight: var(--und-font-weight-regular, 400);
      --_family: var(--und-typeface-code, 'SF Mono', Monaco, Consolas, monospace);
    }

    .type-display-1 {
      --_size: var(--und-type-display-1-size, 2.625rem);
      --_lh: var(--und-type-display-1-leading, 1.2381);
      --_lh-indic: var(--und-text-display-2xl-lh-indic, 1.35);
      --_weight: var(--und-font-weight-regular, 400);
    }

    .type-display-2 {
      --_size: var(--und-type-display-2-size, 2.1875rem);
      --_lh: var(--und-type-display-2-leading, 1.2571);
      --_lh-indic: var(--und-text-display-xl-lh-indic, 1.35);
      --_weight: var(--und-font-weight-regular, 400);
    }

    .type-display-3 {
      --_size: var(--und-type-display-3-size, 1.8125rem);
      --_lh: var(--und-type-display-3-leading, 1.2414);
      --_lh-indic: var(--und-text-display-lg-lh-indic, 1.35);
      --_weight: var(--und-font-weight-regular, 400);
    }

    .weight-regular {
      --_weight: var(--und-font-weight-regular, 400);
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
      --_color: var(--und-fg-muted, #445564);
    }

    .tone-subtle {
      --_color: var(--und-fg-subtle, #4e606f);
    }

    .tone-accent {
      --_color: var(--und-accent-fg, #0064e0);
    }

    .tone-success {
      --_color: var(--und-status-success-fg, #09441f);
    }

    .tone-warning {
      --_color: var(--und-status-warning-fg, #753f07);
    }

    .tone-danger {
      --_color: var(--und-status-danger-fg, #7b0210);
    }

    :host([tone='disabled']) .text {
      --_color: var(--und-fg-disabled, #a4b0bc);
    }

    :host([tone='inherit']) .text {
      --_color: currentcolor;
    }

    :host([align='center']) .text {
      text-align: center;
    }

    :host([align='end']) .text {
      text-align: end;
    }

    :host([text-wrap='nowrap']) .text {
      text-wrap: nowrap;
    }

    :host([text-wrap='balance']) .text {
      text-wrap: balance;
    }

    :host([text-wrap='pretty']) .text {
      text-wrap: pretty;
    }

    :host([strikethrough]) .text {
      text-decoration-line: line-through;
    }

    :host([tabular]) .text {
      font-variant-numeric: tabular-nums;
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
