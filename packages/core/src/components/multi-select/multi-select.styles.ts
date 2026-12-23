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

      /* The list scrolls; the listbox inside it keeps its full height. */
      .list {
        min-block-size: 0;
        overflow: auto;
        overscroll-behavior: contain;
      }

      .listbox {
        outline: none;
      }

      .search {
        display: flex;
        margin: calc(-1 * var(--und-space-1, 0.25rem));
        margin-block-end: var(--und-space-1, 0.25rem);
        padding-block: var(--und-space-2, 0.5rem);
        padding-inline: var(--und-space-3, 0.75rem);
        border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #00000014);
      }

      .search-input {
        flex: 1 1 auto;
        min-inline-size: 0;
        margin: 0;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--und-fg-default, #1c2024);
        font: inherit;
        outline: none;
      }

      .search-input::placeholder {
        color: var(--und-fg-muted, #60646c);
      }

      .badges {
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-space-1, 0.25rem);
      }

      .badge {
        padding-inline: var(--und-space-1-5, 0.375rem);
        border-radius: var(--und-radius-full, 9999px);
        background: var(--und-bg-muted, #0000000d);
        font-size: var(--und-text-caption-size, 0.75rem);
      }
    }
  `,
  // Unlayered, like the shared listbox rules it overrides: each option leads
  // with a 24px checkbox instead of the trailing mark.
  css`
    .popup {
      display: flex;
      flex-direction: column;
      padding: var(--und-space-1, 0.25rem);
      overflow: hidden;
    }

    .popup:not(:popover-open) {
      display: none;
    }

    .popup {
      max-block-size: calc(100dvh - 1rem);
    }

    .list {
      max-block-size: min(var(--und-listbox-max-height, 300px), calc(100dvh - 1rem));
    }

    .select-all {
      padding-block: var(--und-space-1, 0.25rem);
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

    .option[data-mixed] .check {
      border-color: var(--und-accent-solid, #1b1b1b);
      background: var(--und-accent-solid, #1b1b1b);
    }

    .option[data-mixed] .check::after {
      clip-path: inset(45% 20%);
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
