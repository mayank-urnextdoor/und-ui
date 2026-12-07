/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { checkGlyph } from '../listbox/listbox.styles.js';
import { selectStyles } from '../select/select.styles.js';

/**
 * Shadow styles for `und-multi-select`: the trigger, popup and options are
 * those of `und-select`; this adds the token list shown below the trigger.
 */
export const multiSelectStyles = [
  ...selectStyles,
  css`
    @layer und.components {
      .tokens {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .tokens > li {
        display: flex;
        max-inline-size: 100%;
      }
    }
  `,
  // Unlayered, like the shared listbox rules it overrides: each option leads
  // with a 24px checkbox (Astryx MultiSelector) instead of the trailing mark.
  css`
    .popup {
      padding-inline: var(--und-space-1, 0.25rem);
    }

    .option {
      font-weight: var(--und-text-label-md-weight, 500);
    }

    .check {
      order: 0;
      margin-inline-start: 0;
      box-sizing: border-box;
      inline-size: 1.5rem;
      block-size: 1.5rem;
      border: var(--und-border-width, 1px) solid var(--und-border-control, #808080);
      border-radius: var(--und-radius-inner, 0.375rem);
      background: var(--und-bg-surface, #fff);
      clip-path: none;
      color: var(--und-fg-on-accent, #fff);
      visibility: visible;
    }

    .check::after {
      content: '';
      display: block;
      margin: calc((1.5rem - var(--und-border-width, 1px) * 2 - 1rem) / 2);
      ${checkGlyph}
      visibility: hidden;
    }

    .option[aria-selected='true'] .check {
      border-color: var(--und-accent-solid, #1b1b1b);
      background: var(--und-accent-solid, #1b1b1b);
    }

    .option[aria-selected='true'] .check::after {
      visibility: visible;
    }

    @media (forced-colors: active) {
      .check {
        forced-color-adjust: none;
        border-color: ButtonText;
      }

      .option[aria-selected='true'] .check {
        background: Highlight;
        color: HighlightText;
      }
    }
  `,
];
