// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/checkbox-list.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (checkbox-list.css). */
export const checkboxListStyles = css`
  /*
 * .und-checkbox-list: the CSS-only twin of <und-checkbox-list>. A native
 * <fieldset> with a <legend> holds checkboxes as card-like rows (label,
 * description, whole row clickable). Each checkbox is the .und-checkbox
 * markup (checkbox.css).
 *
 *   <fieldset class="und-checkbox-list">
 *     <legend class="und-field__label">Notify me about</legend>
 *     <div class="und-checkbox-list__items">
 *       <div class="und-checkbox">
 *         <span class="und-checkbox__control">
 *           <input class="und-checkbox__input" type="checkbox" id="n1" name="notify" value="mail" />
 *         </span>
 *         <label class="und-checkbox__label" for="n1">Email</label>
 *         <p class="und-field__description">Weekly summary.</p>
 *       </div>
 *     </div>
 *   </fieldset>
 */
  @layer und.components {
    .und-checkbox-list {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, var(--und-space-1, 0.25rem));
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    .und-checkbox-list__items {
      display: flex;
      flex-direction: column;
      gap: var(--und-checkbox-list-gap, 0);
    }

    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox {
      position: relative;
      padding: var(
        --und-checkbox-list-padding,
        var(--und-space-2, 0.5rem) var(--und-space-2, 0.5rem)
      );
      border: 0;
      border-radius: var(--und-checkbox-list-radius, var(--und-shape-control, 0.625rem));
      background: transparent;
      transition: background-color var(--und-motion-hover, 95ms) var(--und-ease-enter, ease);
    }

    /* With dividers, rows divide with a hairline; the last row has none (Astryx ListItem). */
    :is(.und-checkbox-list--dividers, und-checkbox-list[dividers]) .und-checkbox {
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d2d4dc);
      border-radius: 0;
    }

    /* Without dividers, rows sit 2px apart with rounded corners (Astryx List). */
    .und-checkbox-list:not(.und-checkbox-list--dividers) .und-checkbox-list__items {
      gap: var(--und-checkbox-list-gap, 2px);
    }

    :is(.und-checkbox-list--dividers, und-checkbox-list[dividers])
      :is(
        .und-checkbox-list__items > .und-checkbox:last-child,
        und-checkbox:last-of-type > .und-checkbox
      ) {
      border-block-end-width: 0;
    }

    @media (hover: hover) and (forced-colors: none) {
      :is(.und-checkbox-list, und-checkbox-list)
        .und-checkbox:hover:not(:has(.und-checkbox__input:disabled)) {
        background: var(--und-bg-hover, #0000000d);
      }
    }

    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox:has(.und-checkbox__input:checked) {
      background: var(--und-bg-muted, #0000000f);
    }

    :is(.und-checkbox-list, und-checkbox-list)
      .und-checkbox:has(.und-checkbox__input[aria-invalid='true']) {
      box-shadow: inset 0 0 0 var(--und-border-width, 1px) var(--und-status-danger-fg, #b81e27);
    }

    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox__label {
      color: var(--und-fg-default, #23252c);
      font-weight: var(--und-font-weight-normal, 400);
    }

    /* The label's box stretches over the row, so a click anywhere toggles it. */
    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox__label::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }

    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox__control {
      position: relative;
      z-index: 1;
    }

    /* A disabled row dims its control and label (Astryx: 0.5). Astryx also fades the description;
     ours stays readable (AA 1.4.3), a deliberate deviation. */
    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox:has(.und-checkbox__input:disabled) {
      background: transparent;
      opacity: 1;
    }

    :is(.und-checkbox-list, und-checkbox-list)
      .und-checkbox:has(.und-checkbox__input:disabled)
      :is(.und-checkbox__control, .und-checkbox__label) {
      opacity: var(--und-disabled-opacity, 0.5);
    }

    :is(.und-checkbox-list, und-checkbox-list)
      .und-checkbox:has(.und-checkbox__input:disabled)
      > .und-checkbox__label {
      color: var(--und-fg-default, #23252c);
    }

    @media (prefers-reduced-motion: reduce) {
      :is(.und-checkbox-list, und-checkbox-list) .und-checkbox {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      :is(.und-checkbox-list, und-checkbox-list) .und-checkbox:has(.und-checkbox__input:checked) {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
        box-shadow: none;
      }
    }
  }
`;
