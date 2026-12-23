// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/radio-list.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (radio-list.css). */
export const radioListStyles = css`
  /*
 * .und-radio-list: the CSS-only twin of <und-radio-list>. It is a radio group
 * whose options are plain rows: the radio, the label and a description, and
 * the whole row is the click target. Add the modifier
 * to the group; the markup is the same as .und-radio-group (radio.css).
 *
 *   <fieldset class="und-radio-group und-radio-list">
 *     <legend class="und-field__label">Plan</legend>
 *     <div class="und-radio-group__items">
 *       <div class="und-radio">
 *         <span class="und-radio__control">
 *           <input class="und-radio__input" type="radio" id="p1" name="plan" value="free" />
 *         </span>
 *         <label class="und-radio__label" for="p1">Free</label>
 *         <p class="und-field__description">Up to 3 projects.</p>
 *       </div>
 *     </div>
 *   </fieldset>
 */
  @layer und.components {
    :is(.und-radio-list, und-radio-list) .und-radio {
      position: relative;
      padding: var(--und-radio-list-padding, 0);
      transition: background-color var(--und-motion-hover, 130ms) ease;
      border: 0;
      border-radius: var(--und-radio-list-radius, 0);
      background: transparent;
    }

    @media (hover: hover) and (forced-colors: none) {
      :is(.und-radio-list, und-radio-list) .und-radio:hover:not(:has(.und-radio__input:disabled)) {
        background: var(--und-radio-list-hover, transparent);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :is(.und-radio-list, und-radio-list) .und-radio {
        transition: none;
      }
    }

    /* Optional hairline between rows (dividers attribute / --dividers modifier). */
    :is(.und-radio-list--dividers, und-radio-list[dividers]) .und-radio {
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d2d4dc);
    }

    :is(.und-radio-list--dividers, und-radio-list[dividers])
      :is(.und-radio-group__items > .und-radio:last-child, und-radio:last-of-type > .und-radio) {
      border-block-end-width: 0;
    }

    /* Astryx marks an invalid list with its status message only: rows and radios stay neutral. */
    :is(.und-radio-list, und-radio-list)
      .und-radio__input[aria-invalid='true']:not(:checked, :disabled, :hover) {
      border-color: var(--und-border-control, #808080);
    }

    :is(.und-radio-list, und-radio-list) .und-radio__label {
      font-weight: var(--und-font-weight-normal, 400);
    }

    /* The label's box stretches over the row, so a click anywhere selects it. */
    :is(.und-radio-list, und-radio-list) .und-radio__label::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }

    :is(.und-radio-list, und-radio-list) .und-radio__control {
      position: relative;
      z-index: 1;
    }

    /* A disabled row dims its control and label (Astryx: 0.5). Astryx also fades the description;
     ours stays readable (AA 1.4.3), a deliberate deviation. */
    :is(.und-radio-list, und-radio-list) .und-radio:has(.und-radio__input:disabled) {
      background: transparent;
      opacity: 1;
    }

    :is(.und-radio-list, und-radio-list)
      .und-radio:has(.und-radio__input:disabled)
      :is(.und-radio__control, .und-radio__label) {
      opacity: var(--und-disabled-opacity, 0.5);
    }

    :is(.und-radio-list, und-radio-list).und-radio-group--horizontal .und-radio-group__items {
      column-gap: var(--und-radio-group-gap-inline, 1.25rem);
    }
  }
`;
