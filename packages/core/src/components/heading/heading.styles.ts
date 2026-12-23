/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { indicLineHeight } from '../shared/indic.js';

/**
 * Shadow styles for `und-heading`. `@und-ui/css` (`.und-heading`) reads the
 * same custom properties; a parity test keeps the two lists in sync.
 *
 * The scale follows the Astryx heading levels (24/20/17/14/12/10 px at the
 * literal fallbacks) and its display types (42/35/29 px, regular weight).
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
      --_size: var(--und-type-heading-3-size, 1.0625rem);
      --_lh: var(--und-type-heading-3-leading, 1.4118);
      --_lh-indic: var(--und-text-heading-md-lh-indic, 1.5);
      --_color: var(--und-fg-default, #0a1317);
      --_weight: var(--und-type-heading-3-weight, 700);

      margin: 0;
      color: var(--und-heading-color, var(--_color));
      font-family: var(--und-typeface-heading, inherit);
      font-size: var(--und-heading-font-size, var(--_size));
      font-weight: var(--und-heading-font-weight, var(--_weight));
      line-height: var(--_lh);
      overflow-wrap: break-word;
      text-wrap: balance;
    }

    .size-2xs {
      --_size: var(--und-type-heading-6-size, 0.625rem);
      --_lh: var(--und-type-heading-6-leading, 1.6);
      --_weight: var(--und-type-heading-6-weight, 600);
      --_lh-indic: 1.8;
    }

    .size-xs {
      --_size: var(--und-type-heading-5-size, 0.75rem);
      --_lh: var(--und-type-heading-5-leading, 1.6667);
      --_weight: var(--und-type-heading-5-weight, 600);
      --_lh-indic: var(--und-text-caption-lh-indic, 1.8);
    }

    .size-sm {
      --_size: var(--und-type-heading-4-size, 0.875rem);
      --_lh: var(--und-type-heading-4-leading, 1.4286);
      --_weight: var(--und-type-heading-4-weight, 700);
      --_lh-indic: var(--und-text-heading-sm-lh-indic, 1.55);
    }

    .size-lg {
      --_size: var(--und-type-heading-2-size, 1.25rem);
      --_lh: var(--und-type-heading-2-leading, 1.4);
      --_weight: var(--und-type-heading-2-weight, 600);
      --_lh-indic: var(--und-text-heading-lg-lh-indic, 1.45);
    }

    .size-xl {
      --_size: var(--und-type-heading-1-size, 1.5rem);
      --_lh: var(--und-type-heading-1-leading, 1.3333);
      --_weight: var(--und-type-heading-1-weight, 600);
      --_lh-indic: var(--und-text-heading-xl-lh-indic, 1.4);
    }

    .size-2xl {
      --_size: var(--und-text-display-lg-size, 2.75rem);
      --_lh: var(--und-text-display-lg-lh, 1.12);
      --_lh-indic: var(--und-text-display-lg-lh-indic, 1.35);
      --_weight: var(--und-type-heading-1-weight, 600);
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

    :host([tone='muted']) .heading {
      --_color: var(--und-fg-muted, #445564);
    }

    :host([tone='accent']) .heading {
      --_color: var(--und-accent-fg, #0064e0);
    }

    :host([tone='disabled']) .heading {
      --_color: var(--und-fg-disabled, #a4b0bc);
    }

    :host([tone='inherit']) .heading {
      --_color: currentcolor;
    }

    :host([weight='regular']) .heading {
      --_weight: var(--und-font-weight-regular, 400);
    }

    :host([weight='medium']) .heading {
      --_weight: var(--und-font-weight-medium, 500);
    }

    :host([weight='semibold']) .heading {
      --_weight: var(--und-font-weight-semibold, 600);
    }

    :host([weight='bold']) .heading {
      --_weight: var(--und-font-weight-bold, 700);
    }

    :host([align='center']) .heading {
      text-align: center;
    }

    :host([align='end']) .heading {
      text-align: end;
    }

    :host([text-wrap='wrap']) .heading {
      text-wrap: wrap;
    }

    :host([text-wrap='nowrap']) .heading {
      text-wrap: nowrap;
    }

    :host([text-wrap='pretty']) .heading {
      text-wrap: pretty;
    }

    :host([strikethrough]) .heading {
      text-decoration-line: line-through;
    }

    .clamp {
      display: -webkit-box;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: var(--_lines, 1);
      line-clamp: var(--_lines, 1);
    }

    ${indicLineHeight('.heading')}
  }
`;
