// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/form-field.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to the first part of `@und-ui/css` (form-field.css). */
export const fieldStyles = css`
  @layer und.components {
    .und-field {
      --_status-overlap: calc(var(--und-size-element-md, 2rem) / 2);

      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, var(--und-space-1, 0.25rem));
      isolation: isolate;
      min-inline-size: 0;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    .und-field__label {
      display: flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: baseline;
      color: var(--und-field-label-color, var(--und-fg-muted, #474747));
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-field-label-weight, var(--und-font-weight-medium, 500));
      line-height: var(--und-field-label-lh, 1.4286);
      overflow-wrap: anywhere;
      cursor: pointer;
    }

    div.und-field__label {
      cursor: default;
    }

    /* An icon before the label text (und-form-field slot="label-icon"). */
    .und-field__label > :is(und-icon, svg) {
      --und-icon-size: 1rem;

      flex: none;
      align-self: center;
      inline-size: var(--und-icon-size);
      block-size: var(--und-icon-size);
    }

    .und-field__label-row {
      display: flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
    }

    .und-field__label-row > und-info-tip {
      margin-block: calc(-1 * var(--und-space-1, 0.25rem));
    }

    .und-field__label-row[hidden],
    .und-field__label[hidden] {
      display: none;
    }

    .und-field:has(:is(input, textarea, select):disabled) > .und-field__label {
      color: var(--und-fg-disabled, #919191);
      cursor: default;
    }

    .und-field__indicator {
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-font-weight-regular, 400);
      line-height: var(--und-field-supporting-lh, 1.6667);
      white-space: nowrap;
    }

    /* Astryx separates the marker from the label with a middle dot. */
    .und-field__indicator::before {
      content: '∙ ' / '';
    }

    .und-field__description,
    .und-field__error {
      margin: 0;
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-font-weight-regular, 400);
      line-height: var(--und-field-supporting-lh, 1.6667);
      overflow-wrap: anywhere;
    }

    .und-field__description {
      color: var(--und-fg-muted, #62646e);
    }

    /* The label and its description read as one block. */
    :is(.und-field__label, .und-field__label-row):not([hidden]) + .und-field__description {
      margin-block-start: calc(-1 * var(--und-field-gap, var(--und-space-1, 0.25rem)));
    }

    /* Status message box (Astryx FieldStatus): tinted fill, status text colour. */
    .und-field__error {
      --_status-bg: var(--und-field-status-error-bg, var(--und-status-danger-bg, #ffc4be));
      --_status-fg: var(--und-status-danger-fg-strong, #5c0d12);

      display: flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: flex-start;
      margin-block-start: var(--und-space-1, 0.25rem);
      padding: var(--und-space-2, 0.5rem);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--_status-bg);
      color: var(--_status-fg);
    }

    .und-field__error[data-status='warning'] {
      --_status-bg: var(--und-field-status-warning-bg, var(--und-status-warning-bg, #fae19e));
      --_status-fg: var(--und-status-warning-fg-strong, #4f3422);
    }

    .und-field__error[data-status='success'] {
      --_status-bg: var(--und-field-status-success-bg, var(--und-status-success-bg, #bce0bb));
      --_status-fg: var(--und-status-success-fg-strong, #193b2d);
    }

    .und-field__status-icon {
      display: inline-flex;
      flex: none;
      align-items: center;
      block-size: calc(var(--und-text-caption-size, 0.75rem) * 1.6667);
    }

    .und-field__status-icon svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    /* Attached: the box slides under the lower half of the bordered control. */
    .und-field__error--attached {
      position: relative;
      z-index: -1;
      display: block;
      margin-block-start: calc(
        -1 *
          (
            var(--_status-overlap, calc(var(--und-size-element-md, 2rem) / 2)) +
              var(--und-field-gap, var(--und-space-1, 0.25rem))
          )
      );
      padding-block: calc(
          var(--_status-overlap, calc(var(--und-size-element-md, 2rem) / 2)) +
            var(--und-space-2, 0.5rem)
        )
        var(--und-space-2, 0.5rem);
      border-start-start-radius: 0;
      border-start-end-radius: 0;
      pointer-events: none;
    }

    .und-field__error--attached .und-field__status-icon {
      display: none;
    }

    .und-field__error[hidden] {
      display: none;
    }

    .und-field__error-prefix,
    .und-field__label--hidden,
    .und-field--label-hidden
      > :is(
        .und-field__label,
        .und-checkbox__label,
        .und-radio__label,
        .und-switch__label,
        .und-field__description
      ),
    .und-field--label-hidden > .und-field__label-row:not(:focus-within) {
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

    /* The bordered controls sit above an attached status box. */
    :is(.und-field, und-form-field)
      > :is(.und-text-field, .und-textarea, .und-number-input, .und-input-group, .und-date-field) {
      position: relative;
      z-index: 1;
    }

    .und-field:has(> .und-text-field--sm, > .und-number-input--sm, > .und-date-field--sm) {
      --_status-overlap: calc(var(--und-size-element-sm, 1.75rem) / 2);
    }

    .und-field:has(> .und-text-field--lg, > .und-number-input--lg, > .und-date-field--lg) {
      --_status-overlap: calc(var(--und-size-element-lg, 2.25rem) / 2);
    }

    .und-field:has(> .und-textarea) {
      --_status-overlap: var(--und-space-4, 1rem);
    }

    @media (forced-colors: active) {
      .und-field__error {
        outline: 1px solid CanvasText;
        outline-offset: -1px;
      }
    }
  }

  /* Before upgrade: same stacking as the upgraded element, so nothing shifts. */
  @layer und.base {
    und-form-field:not(:defined),
    und-radio-group:not(:defined) {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, var(--und-space-1, 0.25rem));
    }
  }
`;
