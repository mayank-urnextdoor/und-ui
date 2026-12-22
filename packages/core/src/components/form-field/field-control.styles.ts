// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/field-control.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (field-control.css). */
export const fieldControlStyles = css`
  @layer und.components {
    /* A bare native control placed straight in a field gets the text field look. */
    :is(.und-field, und-form-field)
      > :is(
        input:not(
          [type='checkbox'],
          [type='radio'],
          [type='range'],
          [type='file'],
          [type='color'],
          [type='hidden'],
          [type='image'],
          [type='button'],
          [type='submit'],
          [type='reset']
        ),
        select,
        textarea
      ):not([class]) {
      position: relative;
      z-index: 1;
      box-sizing: border-box;
      inline-size: 100%;
      min-block-size: var(--und-size-element-md, 2rem);
      margin: 0;
      padding: var(--und-space-1, 0.25rem) var(--und-space-2, 0.5rem);
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      font: inherit;
      font-size: var(--und-text-body-md-size, 0.875rem);
      line-height: var(--und-text-body-md-lh, 1.4286);
      transition-duration: var(--und-duration-fast, 125ms);
      transition-property: border-color, box-shadow;
      transition-timing-function: var(--und-ease-enter, ease);
    }

    :is(.und-field, und-form-field) > textarea:not([class]) {
      resize: vertical;
    }

    :is(.und-field, und-form-field) > :is(input, select, textarea):not([class])::placeholder {
      color: var(--und-fg-muted, #62646e);
      opacity: 1;
    }

    @media (hover: hover) {
      :is(.und-field, und-form-field)
        > :is(input, select, textarea):not([class]):hover:not(:focus-visible, :disabled) {
        box-shadow: inset 0 0 0 2px
          color-mix(in srgb, var(--und-border-control, #898c96) 30%, transparent);
      }
    }

    :is(.und-field, und-form-field) > :is(input, select, textarea):not([class]):focus-visible {
      border-color: var(--und-accent-solid, #4b4dd5);
      box-shadow: inset 0 0 0 2px
        var(
          --und-field-focus-ring,
          color-mix(in srgb, var(--und-accent-solid, #4b4dd5) 20%, transparent)
        );
      outline: 2px solid transparent;
    }

    :is(.und-field, und-form-field)
      > :is(input, select, textarea):not([class])[aria-invalid='true'] {
      border-color: var(--und-status-danger-border, #c0262c);
    }

    :is(.und-field, und-form-field) > :is(input, select, textarea):not([class]):disabled {
      opacity: var(--und-disabled-opacity, 0.5);
    }

    :is(.und-field, und-form-field) > :is(input, textarea):not([class])[readonly] {
      background: var(--und-bg-muted, #f1f2f6);
    }
  }
`;
