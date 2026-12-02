// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/date-field.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (date-field.css). */
export const dateFieldStyles = css`
  @layer und.components {
    .und-date-field__button {
      display: inline-grid;
      flex: none;
      place-items: center;
      box-sizing: border-box;
      inline-size: var(--und-date-input-button-size, 1.75rem);
      block-size: var(--und-date-input-button-size, 1.75rem);
      padding: 0;
      border: 0;
      border-radius: var(--und-shape-control, 0.375rem);
      background: transparent;
      color: var(--und-fg-muted, #62646e);
      cursor: pointer;
    }

    .und-date-field__button:hover {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-date-field__button:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-date-field__button:disabled {
      cursor: not-allowed;
    }

    .und-date-field__button svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
      fill: none;
      stroke: currentcolor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .und-date-field__popover {
      box-sizing: border-box;
      inset: auto;
      inline-size: max-content;
      max-inline-size: calc(100vw - 1rem);
      max-block-size: calc(100dvh - 1rem);
      margin: 0;
      padding: var(--und-space-3, 0.75rem);
      overflow: auto;
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-popover-radius, var(--und-shape-popover, 0.5rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #23252c);
      box-shadow: var(--und-shadow-2, 0 2px 4px #13151f0f, 0 4px 12px #13151f1a);
    }

    .und-date-field__popover:not([popover]) {
      display: none;
    }

    .und-date-field__presets {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-2, 0.5rem);
      margin-block-end: var(--und-space-3, 0.75rem);
    }

    .und-date-field__presets:empty {
      display: none;
    }

    .und-date-field__range {
      display: flex;
      flex: 1 1 auto;
      gap: var(--und-control-gap, 0.5rem);
      align-items: center;
      min-inline-size: 0;
    }

    .und-date-field__range .und-text-field__input {
      min-inline-size: 5.5rem;
    }

    .und-date-field__separator {
      flex: none;
      color: var(--und-fg-muted, #62646e);
    }

    .und-date-field__sr {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .und-date-time-input__row {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-3, 0.75rem);
    }

    .und-date-time-input__row > * {
      flex: 1 1 10rem;
    }

    @media (pointer: coarse) {
      .und-date-field__button {
        inline-size: max(
          var(--und-date-input-button-size, 1.75rem),
          var(--und-target-min-coarse, 44px)
        );
        block-size: max(
          var(--und-date-input-button-size, 1.75rem),
          var(--und-target-min-coarse, 44px)
        );
      }
    }

    @media (forced-colors: active) {
      .und-date-field__button {
        color: ButtonText;
      }

      .und-date-field__button:focus-visible {
        outline-color: Highlight;
      }

      .und-date-field__button:disabled {
        color: GrayText;
      }

      .und-date-field__popover {
        border-color: CanvasText;
      }
    }
  }

  /* Before upgrade: reserve the label + box height so nothing shifts. */
  @layer und.base {
    und-date-input:not(:defined),
    und-date-range-input:not(:defined),
    und-time-input:not(:defined),
    und-date-time-input:not(:defined) {
      display: block;
      min-block-size: calc(1.4 * 0.875rem + 0.375rem + 2.5rem);
    }
  }
`;
