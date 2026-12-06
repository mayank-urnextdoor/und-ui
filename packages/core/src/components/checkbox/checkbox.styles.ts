// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/checkbox.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (checkbox.css). */
export const checkboxStyles = css`
  /*
 * .und-checkbox: the CSS-only twin of <und-checkbox>. The native checkbox is
 * the visible box (appearance: none), so it keeps native semantics, the
 * indeterminate (mixed) state, form submission and validation.
 *
 *   <div class="und-checkbox">
 *     <span class="und-checkbox__control">
 *       <input class="und-checkbox__input" type="checkbox" id="terms" name="terms" />
 *       <svg class="und-checkbox__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
 *         <path class="und-checkbox__check" d="M3.5 8.5l3 3 6-7" />
 *         <path class="und-checkbox__dash" d="M4 8h8" />
 *       </svg>
 *     </span>
 *     <label class="und-checkbox__label" for="terms">I accept the terms</label>
 *     <p class="und-field__description">Optional description.</p>
 *   </div>
 */
  @layer und.components {
    .und-checkbox {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 0.125rem var(--und-control-gap, 0.5rem);
      align-items: start;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-label-md-size, 0.875rem);
      line-height: 1.4286;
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
      inline-size: var(--und-checkbox-size, 1.5rem);
      block-size: var(--und-checkbox-size, 1.5rem);
    }

    .und-checkbox__input {
      appearance: none;
      margin: 0;
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-radius: var(--und-checkbox-radius, var(--und-shape-control, 0.375rem));
      background: var(--und-bg-surface, #fff);
      cursor: pointer;
      transition:
        background-color var(--und-motion-hover, 130ms) ease,
        border-color var(--und-motion-hover, 130ms) ease;
    }

    @media (hover: hover) and (forced-colors: none) {
      .und-checkbox__input:hover:not(:checked, :indeterminate, :disabled) {
        border-color: color-mix(in srgb, var(--und-border-control, #898c96), currentcolor 20%);
        background: color-mix(in srgb, var(--und-bg-surface, #fff), currentcolor 5%);
      }

      .und-checkbox__input:hover:is(:checked, :indeterminate):not(:disabled) {
        border-color: color-mix(in srgb, var(--und-accent-solid, #504bf2), currentcolor 15%);
        background: color-mix(in srgb, var(--und-accent-solid, #504bf2), currentcolor 15%);
      }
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

    .und-checkbox__input:disabled {
      border-color: var(--und-border-subtle, #d2d4dc);
    }

    .und-checkbox__input:disabled:not(:checked, :indeterminate) {
      background: var(--und-bg-muted, #f1f2f6);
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

    /* Astryx indeterminate bar: half the box wide, 2px thick, fully rounded. */
    .und-checkbox__dash {
      stroke-width: 2px;
      vector-effect: non-scaling-stroke;
    }

    .und-checkbox__input:checked:not(:indeterminate) + .und-checkbox__icon .und-checkbox__check,
    .und-checkbox__input:indeterminate + .und-checkbox__icon .und-checkbox__dash {
      visibility: visible;
    }

    .und-checkbox__label {
      font-weight: var(--und-font-weight-semibold, 600);
      cursor: pointer;
      overflow-wrap: anywhere;
    }

    .und-checkbox:has(.und-checkbox__input:disabled) {
      opacity: var(--und-disabled-opacity, 0.5);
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
