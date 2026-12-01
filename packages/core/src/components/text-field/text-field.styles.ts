// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/text-field.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (text-field.css). */
export const textFieldStyles = css`
  @layer und.components {
    .und-text-field {
      --_border: var(--und-border-control, #898c96);
      --_height: var(--und-text-field-height, var(--und-control-height-md, 2.5rem));

      box-sizing: border-box;
      display: flex;
      gap: var(--und-control-gap, 0.5rem);
      align-items: center;
      min-block-size: var(--_height);
      padding-inline: var(--und-control-padding-x, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--_border);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      cursor: text;
      transition:
        border-color var(--und-motion-hover, 130ms) ease,
        box-shadow var(--und-motion-hover, 130ms) ease;
    }

    .und-text-field:hover {
      --_border: var(--und-border-control-hover, #7d808a);
    }

    .und-text-field:has(.und-text-field__input:focus-visible) {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-text-field:has(.und-text-field__input[aria-invalid='true']) {
      --_border: var(--und-status-danger-fg, #b81e27);

      box-shadow: inset 0 0 0 1px var(--_border);
    }

    .und-text-field:has(.und-text-field__input[readonly]) {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-text-field:has(.und-text-field__input:disabled) {
      background: var(--und-bg-muted, #f1f2f6);
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-text-field__input {
      box-sizing: border-box;
      flex: 1 1 auto;
      min-inline-size: 0;
      inline-size: 100%;
      margin: 0;
      padding-block: 0.375rem;
      padding-inline: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: var(--und-text-field-font-size, var(--und-text-body-md-size, 1rem));
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    .und-text-field__input:focus-visible {
      outline: 2px solid transparent;
    }

    .und-text-field__input::placeholder {
      color: var(--und-fg-muted, #62646e);
      opacity: 1;
    }

    .und-text-field__input:disabled {
      cursor: not-allowed;
    }

    .und-text-field__adornment {
      display: inline-flex;
      flex: none;
      align-items: center;
      color: var(--und-fg-muted, #62646e);
    }

    .und-text-field--sm {
      --_height: var(--und-text-field-height-sm, var(--und-control-height-sm, 2rem));
    }

    .und-text-field--sm .und-text-field__input {
      padding-block: 0.25rem;
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .und-text-field--lg {
      --_height: var(--und-text-field-height-lg, var(--und-control-height-lg, 3rem));
    }

    .und-text-field--lg .und-text-field__input {
      font-size: var(--und-text-body-lg-size, 1.125rem);
    }

    @media (pointer: coarse) {
      .und-text-field {
        min-block-size: max(var(--_height), var(--und-target-min-coarse, 44px));
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-text-field {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-text-field {
        border-color: CanvasText;
      }

      .und-text-field:has(.und-text-field__input:focus-visible) {
        outline-color: Highlight;
      }

      .und-text-field:has(.und-text-field__input:disabled) {
        border-color: GrayText;
        opacity: 1;
      }
    }
  }

  /* Before upgrade: reserve the label + box height so nothing shifts. */
  @layer und.base {
    und-text-field:not(:defined) {
      display: block;
      min-block-size: calc(1.4 * 0.875rem + 0.375rem + 2.5rem);
    }
  }
`;
