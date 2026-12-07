// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/number-input.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (number-input.css). */
export const numberInputStyles = css`
  @layer und.components {
    .und-number-input:has(> .und-number-input__steppers:not([hidden])) {
      padding-inline-end: 0;
    }

    .und-number-input__input {
      font-variant-numeric: tabular-nums;
    }

    .und-number-input__units {
      flex: none;
      color: var(--und-fg-muted, #62646e);
    }

    .und-number-input__units[hidden],
    .und-number-input__steppers[hidden] {
      display: none;
    }

    .und-number-input__steppers {
      display: flex;
      flex: none;
      flex-direction: column-reverse;
      align-self: stretch;
      inline-size: var(--und-number-input-stepper-width, var(--und-space-4, 1rem));
      margin-block: calc(-1 * var(--und-space-1, 0.25rem));
      border-inline-start: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-start-end-radius: var(--und-shape-control, 0.375rem);
      border-end-end-radius: var(--und-shape-control, 0.375rem);
      overflow: hidden;
    }

    .und-number-input__button {
      box-sizing: border-box;
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: center;
      min-block-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
      background: var(--und-bg-surface, #fff);
      color: var(--und-icon-muted, var(--und-fg-muted, #62646e));
      cursor: pointer;
      user-select: none;
      transition: background-color var(--und-duration-fast, 175ms) var(--und-ease-enter, ease);
    }

    .und-number-input__button + .und-number-input__button {
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
    }

    .und-number-input__button svg {
      inline-size: 0.75rem;
      block-size: 0.75rem;
    }

    .und-number-input__button:hover {
      background: var(--und-bg-muted-hover, #e8e9ee);
      color: var(--und-fg-default, #23252c);
    }

    .und-number-input__button:active {
      background: var(--und-bg-muted-active, #dddfe6);
    }

    .und-number-input__button:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: calc(-1 * var(--und-focus-width, 2px));
    }

    .und-number-input__button:disabled {
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-disabled, #9a9ca6);
      cursor: default;
    }

    @media (pointer: coarse) {
      .und-number-input__steppers {
        display: none;
      }

      .und-number-input:has(> .und-number-input__steppers) {
        padding-inline-end: var(--und-space-2, 0.5rem);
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
      min-block-size: calc(1.4286 * 0.875rem + 0.25rem + 2.5rem);
    }
  }
`;
