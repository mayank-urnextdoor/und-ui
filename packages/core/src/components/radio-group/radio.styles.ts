// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/radio.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (radio.css). */
export const radioStyles = css`
  @layer und.components {
    .und-radio-group {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, 0.375rem);
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    .und-radio-group__items {
      display: flex;
      flex-direction: column;
      gap: var(--und-radio-group-gap, 0.5rem);
    }

    .und-radio-group--horizontal .und-radio-group__items {
      flex-flow: row wrap;
      column-gap: var(--und-radio-group-gap-inline, 1.5rem);
    }

    .und-radio {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 0.125rem var(--und-control-gap, 0.5rem);
      align-items: start;
    }

    .und-radio > :not(.und-radio__control) {
      grid-column: 2;
    }

    .und-radio__control {
      display: inline-grid;
      place-items: center;
      min-block-size: max(1lh, var(--und-target-min, 24px));
      min-inline-size: var(--und-target-min, 24px);
    }

    .und-radio__input {
      box-sizing: border-box;
      inline-size: var(--und-radio-size, 1.125rem);
      block-size: var(--und-radio-size, 1.125rem);
      margin: 0;
      border: var(--und-border-width-thick, 2px) solid var(--und-border-control, #898c96);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      cursor: pointer;
      appearance: none;
      transition:
        border-color var(--und-motion-hover, 130ms) ease,
        border-width var(--und-motion-press, 80ms) ease;
    }

    .und-radio__input:hover {
      border-color: var(--und-border-control-hover, #7d808a);
    }

    .und-radio__input:checked {
      border-width: calc(var(--und-radio-size, 1.125rem) * 0.3);
      border-color: var(--und-accent-solid, #504bf2);
    }

    .und-radio__input:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-radio__input[aria-invalid='true'] {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .und-radio__label {
      cursor: pointer;
      overflow-wrap: anywhere;
    }

    .und-radio:has(.und-radio__input:disabled) {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-radio:has(.und-radio__input:disabled) .und-radio__input,
    .und-radio:has(.und-radio__input:disabled) .und-radio__label {
      cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
      .und-radio__input {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-radio__input,
      .und-radio__input:hover {
        border-color: CanvasText;
        background: Canvas;
        forced-color-adjust: none;
      }

      .und-radio__input:checked {
        border-color: Highlight;
      }

      .und-radio__input:focus-visible {
        outline-color: Highlight;
      }

      .und-radio__input:disabled {
        border-color: GrayText;
      }

      .und-radio:has(.und-radio__input:disabled) {
        opacity: 1;
      }
    }
  }

  @layer und.components {
    /* Coarse pointers: the row and the hit area of the input reach the touch
     target size. The input's own ::before is part of the input for hit testing. */
    @media (pointer: coarse) {
      .und-radio__control {
        min-block-size: max(1lh, var(--und-target-min-coarse, 44px));
        min-inline-size: var(--und-target-min-coarse, 44px);
      }

      .und-radio__input {
        position: relative;
      }

      .und-radio__input::before {
        content: '';
        position: absolute;
        inset: calc((100% - var(--und-target-min-coarse, 44px)) / 2);
      }
    }
  }

  /* Before upgrade: one row per option. */
  @layer und.base {
    und-radio:not(:defined) {
      display: block;
      min-block-size: 1.5rem;
      padding-inline-start: calc(var(--und-target-min, 24px) + 0.5rem);
    }
  }
`;
