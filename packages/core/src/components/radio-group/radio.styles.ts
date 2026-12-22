// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/radio.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (radio.css). */
export const radioStyles = css`
  /*
 * .und-radio / .und-radio-group: the CSS-only twin of <und-radio-group> and
 * <und-radio>. Use a native <fieldset> and <legend> for the group; native
 * radios that share a name already get arrow-key navigation.
 *
 *   <fieldset class="und-radio-group">
 *     <legend class="und-field__label">Delivery</legend>
 *     <div class="und-radio">
 *       <span class="und-radio__control">
 *         <input class="und-radio__input" type="radio" id="d1" name="delivery" value="std" />
 *       </span>
 *       <label class="und-radio__label" for="d1">Standard</label>
 *     </div>
 *   </fieldset>
 *
 * Modifier: .und-radio-group--horizontal.
 */
  @layer und.components {
    .und-radio-group {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, var(--und-space-1, 0.25rem));
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-label-md-size, 0.875rem);
      line-height: 1.4286;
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
      gap: 0 var(--und-control-gap, 0.5rem);
      align-items: start;
    }

    .und-radio > :not(.und-radio__control) {
      grid-column: 2;
    }

    /* End content (slot="end"): a third column spanning the row. */
    .und-radio--has-end {
      grid-template-columns: auto minmax(0, 1fr) auto;
    }

    .und-radio > .und-radio__end {
      display: flex;
      grid-row: 1 / span 4;
      grid-column: 3;
      align-items: center;
      align-self: center;
    }

    .und-radio__control {
      display: inline-grid;
      place-items: center;
      min-block-size: max(1lh, var(--und-target-min, 24px));
      min-inline-size: var(--und-target-min, 24px);
    }

    .und-radio__input {
      box-sizing: border-box;
      inline-size: var(--und-radio-size, 1.5rem);
      block-size: var(--und-radio-size, 1.5rem);
      margin: 0;
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      cursor: pointer;
      appearance: none;
      transition:
        background-color var(--und-motion-hover, 130ms) ease,
        border-color var(--und-motion-hover, 130ms) ease;
    }

    @media (hover: hover) and (forced-colors: none) {
      .und-radio__input:hover:not(:checked, :disabled) {
        border-color: color-mix(in srgb, var(--und-border-control, #898c96), currentcolor 20%);
        background: color-mix(in srgb, var(--und-bg-surface, #fff), currentcolor 5%);
      }

      .und-radio__input:hover:checked:not(:disabled) {
        --_fill: color-mix(in srgb, var(--und-accent-solid, #504bf2), currentcolor 15%);
      }
    }

    /* Checked: accent disc with an on-accent dot, 10/24 of the circle (5px radius inside the 11px padding box). */
    .und-radio__input:checked {
      --_fill: var(--und-accent-solid, #504bf2);

      border-color: var(--_fill);
      background: radial-gradient(
        circle closest-side,
        var(--und-fg-on-accent, #fff) 0 44.5%,
        var(--_fill) 46.5%
      );
    }

    .und-radio__input:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-radio__input:disabled {
      border-color: var(--und-border-subtle, #d2d4dc);
    }

    .und-radio__input:disabled:not(:checked) {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-radio__input[aria-invalid='true'] {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .und-radio__label {
      padding-block: max(0px, calc((var(--und-target-min, 24px) - 1lh) / 2));
      font-weight: var(--und-font-weight-regular, 400);
      cursor: pointer;
      overflow-wrap: anywhere;
    }

    /* With a description the control centres across both lines (Astryx align=center). */
    .und-radio:has(.und-field__description:not([hidden])) {
      align-items: center;
    }

    .und-radio:has(.und-field__description:not([hidden])) > .und-radio__control {
      grid-row: 1 / span 2;
    }

    .und-radio:has(.und-field__description:not([hidden])) > .und-radio__label {
      padding-block: 0;
    }

    .und-radio:has(.und-radio__input:disabled) {
      opacity: var(--und-disabled-opacity, 0.5);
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
        background: radial-gradient(circle closest-side, HighlightText 0 44.5%, Highlight 46.5%);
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
