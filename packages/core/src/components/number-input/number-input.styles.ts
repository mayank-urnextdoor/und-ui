// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/number-input.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (number-input.css). */
export const numberInputStyles = css`
  @layer und.components {
    .und-number-input {
      padding-inline: 0;
      overflow: hidden;
    }

    .und-number-input__input {
      padding-inline: var(--und-control-gap, 0.5rem);
      font-variant-numeric: tabular-nums;
      text-align: center;
    }

    .und-number-input__button {
      box-sizing: border-box;
      display: inline-grid;
      place-items: center;
      align-self: stretch;
      min-inline-size: max(
        var(--und-target-min, 24px),
        var(--_height) - var(--und-border-width, 1px) * 2
      );
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: var(--und-fg-default, #23252c);
      font: inherit;
      font-size: var(--und-text-body-lg-size, 1.125rem);
      line-height: 1;
      cursor: pointer;
      user-select: none;
      transition: background-color var(--und-motion-hover, 130ms) ease;
    }

    .und-number-input__button:hover {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-number-input__button:active {
      background: var(--und-bg-muted-hover, #e4e6ee);
    }

    .und-number-input__button:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: calc(-1 * var(--und-focus-width, 2px));
    }

    .und-number-input__button:disabled {
      background: transparent;
      color: var(--und-fg-disabled, #9a9ca6);
      cursor: not-allowed;
    }

    .und-number-input .und-text-field__adornment {
      align-self: stretch;
    }

    .und-number-input .und-text-field__adornment[hidden] {
      display: none;
    }

    @media (pointer: coarse) {
      .und-number-input__button {
        min-inline-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-number-input__button {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-number-input__button {
        color: ButtonText;
      }

      .und-number-input__button:hover {
        background: Highlight;
        color: HighlightText;
      }

      .und-number-input__button:disabled {
        color: GrayText;
      }

      .und-number-input__button:focus-visible {
        outline-color: Highlight;
      }
    }
  }

  /* Before upgrade: reserve the label + box height so nothing shifts. */
  @layer und.base {
    und-number-input:not(:defined) {
      display: block;
      min-block-size: calc(1.4 * 0.875rem + 0.375rem + 2.5rem);
    }
  }
`;
