// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/form-field.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to the first part of `@und-ui/css` (form-field.css). */
export const fieldStyles = css`
  @layer und.components {
    .und-field {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, 0.375rem);
      min-inline-size: 0;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    .und-field__label {
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-text-label-md-weight, 500);
      line-height: var(--und-text-label-md-lh, 1.4);
      overflow-wrap: anywhere;
    }

    .und-field__indicator {
      margin-inline-start: 0.25em;
      color: var(--und-fg-muted, #62646e);
      font-weight: 400;
    }

    .und-field__description,
    .und-field__error {
      margin: 0;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-text-body-sm-lh, 1.45);
      overflow-wrap: anywhere;
    }

    .und-field__description {
      color: var(--und-fg-muted, #62646e);
    }

    .und-field__error {
      color: var(--und-status-danger-fg, #b81e27);
      font-weight: 600;
    }

    .und-field__error[hidden] {
      display: none;
    }

    .und-field__error-prefix {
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
  }

  /* Before upgrade: same stacking as the upgraded element, so nothing shifts. */
  @layer und.base {
    und-form-field:not(:defined),
    und-radio-group:not(:defined) {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, 0.375rem);
    }
  }
`;
