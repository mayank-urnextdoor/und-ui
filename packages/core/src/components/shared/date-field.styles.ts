// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/date-field.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (date-field.css). */
export const dateFieldStyles = css`
  /*
 * .und-date-field: the parts that the date and time components add around a
 * text field (.und-text-field): the calendar button, the calendar popover,
 * the two inputs of a range field and the date-time row.
 *
 *   <div class="und-field">
 *     <label class="und-field__label" for="due">Due date</label>
 *     <div class="und-text-field">
 *       <input class="und-text-field__input" id="due" type="date" />
 *     </div>
 *   </div>
 *
 * Without JavaScript the native <input type="date"> and <input type="time">
 * styled by .und-text-field are the fallback: the calendar grid needs the
 * <und-calendar> element and has no CSS-only twin. The components render the
 * classes below in the light DOM and adopt this same CSS text; a parity test
 * keeps the two identical.
 */
  @layer und.components {
    .und-date-field__button {
      display: inline-grid;
      flex: none;
      place-items: center;
      box-sizing: border-box;
      inline-size: var(--und-date-input-button-size, 1.5rem);
      block-size: var(--und-date-input-button-size, 1.5rem);
      margin-block: -0.125rem;
      margin-inline: -0.25rem;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-element, var(--und-shape-control, 0.625rem));
      background: transparent;
      color: var(--und-icon-muted, var(--und-fg-muted, #62646e));
      transition: background-color var(--und-duration-fast, 125ms) ease;
      cursor: pointer;
    }

    /* The clock of a time field: the same 16px glyph, not a button. */
    .und-text-field__adornment > svg {
      color: var(--und-icon-muted, var(--und-fg-muted, #62646e));
    }

    @media (hover: hover) and (forced-colors: none) {
      .und-date-field__button:hover:not(:disabled) {
        background: var(--und-bg-muted, #f1f2f6);
      }
    }

    .und-date-field__button:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-date-field__button:disabled {
      cursor: not-allowed;
    }

    .und-date-field__button svg,
    .und-text-field__adornment > svg {
      inline-size: 1rem;
      block-size: 1rem;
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
      padding: 0;
      overflow: auto;
      border: 0;
      border-radius: var(--und-popover-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #23252c);
      box-shadow: var(--und-shadow-1, 0 2px 4px #0000000d, 0 4px 8px #0000001a);
    }

    .und-date-field__popover:not([popover]) {
      display: none;
    }

    /* With presets the popover is a row: the preset list, a divider, then the calendar. */
    .und-date-field__popover:popover-open:has(> .und-date-field__presets:not(:empty)) {
      display: flex;
      align-items: stretch;
    }

    .und-date-field__presets {
      display: flex;
      flex: none;
      flex-direction: column;
      gap: var(--und-space-1, 0.25rem);
      box-sizing: border-box;
      min-inline-size: 140px;
      padding: var(--und-space-3, 0.75rem);
      border-inline-end: var(--und-border-width, 1px) solid var(--und-border-default, #d4d4d4);
    }

    .und-date-field__presets > button {
      display: block;
      inline-size: 100%;
      margin: 0;
      padding: var(--und-space-1, 0.25rem) var(--und-space-2, 0.5rem);
      border: 0;
      border-radius: var(--und-radius-element, 0.625rem);
      background: transparent;
      color: var(--und-fg-default, #23252c);
      font: inherit;
      font-size: var(--und-text-label-md-size, 0.875rem);
      line-height: var(--und-text-label-md-lh, 1.4286);
      text-align: start;
      cursor: pointer;
    }

    @media (hover: hover) {
      .und-date-field__presets > button:hover {
        background: var(--und-bg-hover, #0000000d);
      }
    }

    .und-date-field__presets > button:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: calc(var(--und-focus-width, 2px) * -1);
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

    /* An empty range that is not being edited: one prompt, no second input. */
    .und-date-field__range[data-compact] .und-date-field__separator,
    .und-date-field__range[data-compact] [data-und-part='control-end'] {
      display: none;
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
      gap: var(--und-space-2, 0.5rem);
    }

    /* One group label for both parts: each part keeps its label for assistive technology. */
    .und-date-time-input__row .und-field__label {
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

    /* The row's status shows once, in the tab under both parts: the parts only take the colour. */
    .und-date-time-input__row .und-text-field__status-icon {
      display: none;
    }

    /* The row is the bordered control of its field: it sits above the attached status tab, which keeps its icon. */
    .und-field > .und-date-time-input__row {
      position: relative;
      z-index: 1;
    }

    .und-field:has(> .und-date-time-input__row)
      > .und-field__error--attached
      .und-field__status-icon {
      display: inline-flex;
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
        border: var(--und-border-width, 1px) solid CanvasText;
      }
    }
  }

  @layer und.base {
    und-date-input,
    und-date-range-input,
    und-time-input,
    und-date-time-input {
      min-inline-size: 180px;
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
