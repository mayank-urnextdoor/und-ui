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
      gap: var(--und-form-layout-gap, var(--und-space-4, 1rem));
      container-type: inline-size;
      min-inline-size: 0;
    }

    :is(.und-form-layout, und-form-layout) > :is(.und-form-layout__row, und-form-field) {
      display: grid;
      grid-template-columns: minmax(0, var(--und-form-layout-label-size, 12rem)) minmax(0, 1fr);
      gap: var(--und-field-gap, var(--und-space-1, 0.25rem))
        var(--und-form-layout-column-gap, var(--und-space-4, 1rem));
      align-items: start;
    }

    /* Centre the label line on the first control row. */
    :is(.und-form-layout, und-form-layout:not([direction='vertical']))
      > :is(.und-form-layout__row, und-form-field)
      > :is(.und-field__label, label) {
      padding-block-start: max(0px, calc((var(--und-control-height-md, 2.5rem) - 1lh) / 2));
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

    :is(
        .und-form-layout--stacked,
        .und-form-layout--horizontal,
        und-form-layout[labels='top']:not([direction='horizontal-labels']),
        und-form-layout[direction='vertical'],
        und-form-layout[direction='horizontal']
      )
      > :is(.und-form-layout__row, und-form-field) {
      display: flex;
      flex-direction: column;
    }

    :is(
        .und-form-layout--stacked,
        .und-form-layout--horizontal,
        und-form-layout[labels='top']:not([direction='horizontal-labels']),
        und-form-layout[direction='vertical'],
        und-form-layout[direction='horizontal']
      )
      > :is(.und-form-layout__row, und-form-field)
      > :is(.und-field__label, label) {
      padding-block-start: 0;
    }

    :is(.und-form-layout--horizontal, und-form-layout[direction='horizontal']) {
      display: grid;
      grid-auto-columns: minmax(0, 1fr);
      grid-auto-flow: column;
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

      :is(.und-form-layout, und-form-layout)
        > :is(.und-form-layout__row, und-form-field)
        > :is(.und-field__label, label) {
        padding-block-start: 0;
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
