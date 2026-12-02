// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/form-layout.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (form-layout.css). */
export const formLayoutStyles = css`
  @layer und.components {
    .und-form-layout,
    und-form-layout {
      display: flex;
      flex-direction: column;
      gap: var(--und-form-layout-gap, var(--und-gap-stack-lg, 1.5rem));
      container-type: inline-size;
      min-inline-size: 0;
    }

    :is(.und-form-layout, und-form-layout) > :is(.und-form-layout__row, und-form-field) {
      display: grid;
      grid-template-columns: minmax(0, var(--und-form-layout-label-size, 12rem)) minmax(0, 1fr);
      gap: var(--und-field-gap, 0.375rem)
        var(--und-form-layout-column-gap, var(--und-gap-inline-lg, 1.5rem));
      align-items: start;
    }

    :is(.und-form-layout, und-form-layout)
      > :is(.und-form-layout__row, und-form-field)
      > :is(.und-field__label, label) {
      grid-row: 1 / span 4;
      grid-column: 1;
    }

    :is(.und-form-layout, und-form-layout)
      > :is(.und-form-layout__row, und-form-field)
      > :not(.und-field__label, label) {
      grid-column: 2;
    }

    :is(.und-form-layout--stacked, und-form-layout[labels='top'])
      > :is(.und-form-layout__row, und-form-field) {
      grid-template-columns: minmax(0, 1fr);
    }

    :is(.und-form-layout--stacked, und-form-layout[labels='top'])
      > :is(.und-form-layout__row, und-form-field)
      > :is(.und-field__label, label, *) {
      grid-row: auto;
      grid-column: 1;
    }

    @container (max-inline-size: 36em) {
      :is(.und-form-layout, und-form-layout) > :is(.und-form-layout__row, und-form-field) {
        grid-template-columns: minmax(0, 1fr);
      }

      :is(.und-form-layout, und-form-layout)
        > :is(.und-form-layout__row, und-form-field)
        > :is(.und-field__label, label, *) {
        grid-row: auto;
        grid-column: 1;
      }
    }
  }

  /* Before upgrade: same container behaviour, so nothing shifts. */
  @layer und.base {
    und-form-layout:not(:defined) {
      display: flex;
      flex-direction: column;
    }
  }
`;
