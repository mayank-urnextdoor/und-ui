// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/checkbox-list.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (checkbox-list.css). */
export const checkboxListStyles = css`
  @layer und.components {
    .und-checkbox-list {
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

    .und-checkbox-list__items {
      display: flex;
      flex-direction: column;
      gap: var(--und-checkbox-list-gap, 0.5rem);
    }

    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox {
      position: relative;
      padding: var(
        --und-checkbox-list-padding,
        var(--und-space-3, 0.75rem) var(--und-space-4, 1rem)
      );
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d6d8dd);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      transition:
        border-color var(--und-motion-hover, 130ms) ease,
        background-color var(--und-motion-hover, 130ms) ease;
    }

    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox:hover {
      border-color: var(--und-border-control-hover, #7d808a);
    }

    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox:has(.und-checkbox__input:checked) {
      border-color: var(--und-accent-solid, #504bf2);
      background: var(--und-accent-bg, #eff2fe);
      box-shadow: inset 0 0 0 var(--und-border-width, 1px) var(--und-accent-solid, #504bf2);
    }

    :is(.und-checkbox-list, und-checkbox-list)
      .und-checkbox:has(.und-checkbox__input[aria-invalid='true']) {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox__label {
      font-weight: var(--und-font-weight-medium, 500);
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

    /* A disabled row dims its control and label, not its description (which stays readable). */
    :is(.und-checkbox-list, und-checkbox-list) .und-checkbox:has(.und-checkbox__input:disabled) {
      background: var(--und-bg-muted, #f1f2f6);
      opacity: 1;
    }

    :is(.und-checkbox-list, und-checkbox-list)
      .und-checkbox:has(.und-checkbox__input:disabled)
      :is(.und-checkbox__control, .und-checkbox__label) {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    @media (prefers-reduced-motion: reduce) {
      :is(.und-checkbox-list, und-checkbox-list) .und-checkbox {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      :is(.und-checkbox-list, und-checkbox-list) .und-checkbox,
      :is(.und-checkbox-list, und-checkbox-list) .und-checkbox:hover {
        border-color: CanvasText;
      }

      :is(.und-checkbox-list, und-checkbox-list) .und-checkbox:has(.und-checkbox__input:checked) {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
        border-color: Highlight;
        box-shadow: none;
      }
    }
  }
`;
