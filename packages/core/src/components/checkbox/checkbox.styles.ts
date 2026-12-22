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
 *         <path class="und-checkbox__check" d="M2.4 8l4 4 7.2-8" />
 *         <path class="und-checkbox__dash" d="M2.3 8h11.4" />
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
      gap: 0 var(--und-control-gap, 0.5rem);
      align-items: start;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-label-md-size, 0.875rem);
      line-height: 1.4286;
    }

    .und-checkbox > :not(.und-checkbox__control) {
      grid-column: 2;
    }

    /* The status message spans the whole row, under the box too (Astryx). */
    .und-checkbox > .und-field__error {
      grid-column: 1 / -1;
    }

    /* End content (slot="end"): a third column spanning the row. */
    .und-checkbox--has-end {
      grid-template-columns: auto minmax(0, 1fr) auto;
    }

    .und-checkbox > .und-checkbox__end {
      display: flex;
      grid-row: 1 / span 4;
      grid-column: 3;
      align-items: center;
      align-self: center;
    }

    .und-checkbox__control {
      display: inline-grid;
      place-items: center;
      min-block-size: max(1lh, var(--und-target-min, 24px));
      min-inline-size: var(--und-target-min, 24px);
    }

    .und-checkbox__input {
      grid-area: 1 / 1;
      box-sizing: border-box;
      inline-size: var(--und-checkbox-size, 1.5rem);
      block-size: var(--und-checkbox-size, 1.5rem);
      appearance: none;
      margin: 0;
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-radius: var(--und-checkbox-radius, var(--und-radius-inner, 0.375rem));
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

    /* Pressed: the 10% pressed overlay over the box (Astryx --color-overlay-pressed). */
    @media (forced-colors: none) {
      .und-checkbox__input:active:not(:disabled) {
        background-image: linear-gradient(
          var(--und-bg-pressed, #0000001a),
          var(--und-bg-pressed, #0000001a)
        );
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

    /* Astryx draws the mark at 14/24 of the box. */
    .und-checkbox__icon {
      grid-area: 1 / 1;
      box-sizing: border-box;
      inline-size: calc(var(--und-checkbox-size, 1.5rem) * 7 / 12);
      block-size: calc(var(--und-checkbox-size, 1.5rem) * 7 / 12);
      color: var(--und-fg-on-accent, #fff);
      fill: none;
      stroke: currentcolor;
      stroke-width: 2.4;
      stroke-linecap: round;
      stroke-linejoin: round;
      pointer-events: none;
    }

    /* An unchecked box draws no mark (Astryx renders none either). */
    .und-checkbox__input:not(:checked, :indeterminate) + .und-checkbox__icon {
      display: none;
    }

    .und-checkbox__check,
    .und-checkbox__dash {
      display: none;
    }

    /* Astryx indeterminate bar: half the box wide, 2px thick, fully rounded. */
    .und-checkbox__dash {
      stroke-width: 2px;
      vector-effect: non-scaling-stroke;
    }

    .und-checkbox__input:checked:not(:indeterminate) + .und-checkbox__icon .und-checkbox__check,
    .und-checkbox__input:indeterminate + .und-checkbox__icon .und-checkbox__dash {
      display: inline;
    }

    .und-checkbox__label {
      padding-block: max(0px, calc((var(--und-target-min, 24px) - 1lh) / 2));
      color: var(--und-field-label-color, var(--und-fg-muted, #474747));
      font-weight: var(--und-field-label-weight, var(--und-font-weight-medium, 500));
      cursor: pointer;
      overflow-wrap: anywhere;
    }

    /* With a description the control centres across both lines (Astryx align=center). */
    .und-checkbox:has(.und-field__description:not([hidden])) {
      align-items: center;
    }

    .und-checkbox:has(.und-field__description:not([hidden])) > .und-checkbox__control {
      grid-row: 1 / span 2;
    }

    .und-checkbox:has(.und-field__description:not([hidden])) > .und-checkbox__label {
      padding-block: 0;
    }

    /* Disabled (Astryx CheckboxInput): the box fades and the label greys; the description stays readable. */
    .und-checkbox:has(.und-checkbox__input:disabled) > .und-checkbox__control {
      opacity: var(--und-disabled-opacity, 0.5);
    }

    .und-checkbox:has(.und-checkbox__input:disabled) > .und-checkbox__label {
      color: var(--und-fg-disabled, #919191);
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

      .und-checkbox:has(.und-checkbox__input:disabled) > .und-checkbox__control {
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
