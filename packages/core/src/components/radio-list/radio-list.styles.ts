// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/radio-list.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (radio-list.css). */
export const radioListStyles = css`
  @layer und.components {
    :is(.und-radio-list, und-radio-list) .und-radio {
      position: relative;
      padding: var(--und-radio-list-padding, var(--und-space-3, 0.75rem) var(--und-space-4, 1rem));
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d6d8dd);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      transition:
        border-color var(--und-motion-hover, 130ms) ease,
        background-color var(--und-motion-hover, 130ms) ease;
    }

    :is(.und-radio-list, und-radio-list) .und-radio:hover {
      border-color: var(--und-border-control-hover, #7d808a);
    }

    :is(.und-radio-list, und-radio-list) .und-radio:has(.und-radio__input:checked) {
      border-color: var(--und-accent-solid, #504bf2);
      background: var(--und-accent-bg, #eff2fe);
      box-shadow: inset 0 0 0 var(--und-border-width, 1px) var(--und-accent-solid, #504bf2);
    }

    :is(.und-radio-list, und-radio-list) .und-radio:has(.und-radio__input[aria-invalid='true']) {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    :is(.und-radio-list, und-radio-list) .und-radio__label {
      font-weight: var(--und-font-weight-medium, 500);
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

    /* A disabled row dims its control and label, not its description (which stays readable). */
    :is(.und-radio-list, und-radio-list) .und-radio:has(.und-radio__input:disabled) {
      background: var(--und-bg-muted, #f1f2f6);
      opacity: 1;
    }

    :is(.und-radio-list, und-radio-list)
      .und-radio:has(.und-radio__input:disabled)
      :is(.und-radio__control, .und-radio__label) {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    @media (prefers-reduced-motion: reduce) {
      :is(.und-radio-list, und-radio-list) .und-radio {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      :is(.und-radio-list, und-radio-list) .und-radio,
      :is(.und-radio-list, und-radio-list) .und-radio:hover {
        border-color: CanvasText;
      }

      :is(.und-radio-list, und-radio-list) .und-radio:has(.und-radio__input:checked) {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
        border-color: Highlight;
        box-shadow: none;
      }
    }
  }
`;
