// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/checkbox.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (checkbox.css). */
export const checkboxStyles = css`
  @layer und.components {
    .und-checkbox {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 0.125rem var(--und-control-gap, 0.5rem);
      align-items: start;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    .und-checkbox > :not(.und-checkbox__control) {
      grid-column: 2;
    }

    .und-checkbox__control {
      display: inline-grid;
      place-items: center;
      min-block-size: max(1lh, var(--und-target-min, 24px));
      min-inline-size: var(--und-target-min, 24px);
    }

    .und-checkbox__input,
    .und-checkbox__icon {
      grid-area: 1 / 1;
      box-sizing: border-box;
      inline-size: var(--und-checkbox-size, 1.125rem);
      block-size: var(--und-checkbox-size, 1.125rem);
    }

    .und-checkbox__input {
      appearance: none;
      margin: 0;
      border: var(--und-border-width-thick, 2px) solid var(--und-border-control, #898c96);
      border-radius: var(--und-checkbox-radius, 0.25rem);
      background: var(--und-bg-surface, #fff);
      cursor: pointer;
      transition:
        background-color var(--und-motion-hover, 130ms) ease,
        border-color var(--und-motion-hover, 130ms) ease;
    }

    .und-checkbox__input:hover {
      border-color: var(--und-border-control-hover, #7d808a);
    }

    .und-checkbox__input:checked,
    .und-checkbox__input:indeterminate {
      border-color: var(--und-accent-solid, #504bf2);
      background: var(--und-accent-solid, #504bf2);
    }

    .und-checkbox__input:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-checkbox__input[aria-invalid='true'] {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .und-checkbox__icon {
      color: var(--und-fg-on-accent, #fff);
      fill: none;
      stroke: currentcolor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      pointer-events: none;
    }

    .und-checkbox__check,
    .und-checkbox__dash {
      visibility: hidden;
    }

    .und-checkbox__input:checked:not(:indeterminate) + .und-checkbox__icon .und-checkbox__check,
    .und-checkbox__input:indeterminate + .und-checkbox__icon .und-checkbox__dash {
      visibility: visible;
    }

    .und-checkbox__label {
      cursor: pointer;
      overflow-wrap: anywhere;
    }

    .und-checkbox:has(.und-checkbox__input:disabled) {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-checkbox:has(.und-checkbox__input:disabled) .und-checkbox__input,
    .und-checkbox:has(.und-checkbox__input:disabled) .und-checkbox__label {
      cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
      .und-checkbox__input {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-checkbox__input,
      .und-checkbox__icon {
        forced-color-adjust: none;
      }

      .und-checkbox__input,
      .und-checkbox__input:hover {
        border-color: CanvasText;
        background: Canvas;
      }

      .und-checkbox__input:checked,
      .und-checkbox__input:indeterminate {
        border-color: Highlight;
        background: Highlight;
      }

      .und-checkbox__input:focus-visible {
        outline-color: Highlight;
      }

      .und-checkbox__input:disabled {
        border-color: GrayText;
      }

      .und-checkbox__icon {
        color: HighlightText;
      }

      .und-checkbox:has(.und-checkbox__input:disabled) {
        opacity: 1;
      }
    }
  }

  @layer und.components {
    /* Coarse pointers: the row and the hit area of the input reach the touch
     target size. The input's own ::before is part of the input for hit testing. */
    @media (pointer: coarse) {
      .und-checkbox__control {
        min-block-size: max(1lh, var(--und-target-min-coarse, 44px));
        min-inline-size: var(--und-target-min-coarse, 44px);
      }

      .und-checkbox__input {
        position: relative;
      }

      .und-checkbox__input::before {
        content: '';
        position: absolute;
        inset: calc((100% - var(--und-target-min-coarse, 44px)) / 2);
      }
    }
  }

  /* Before upgrade: one row, the height of the upgraded control. */
  @layer und.base {
    und-checkbox:not(:defined) {
      display: block;
      min-block-size: 1.5rem;
      padding-inline-start: calc(var(--und-target-min, 24px) + 0.5rem);
    }
  }
`;
