// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/selectable-card-group.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (selectable-card-group.css). */
export const selectableCardGroupStyles = css`
  @layer und.components {
    .und-selectable-card-group {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, var(--und-space-1, 0.25rem));
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }

    .und-selectable-card-group > legend {
      float: inline-start;
      inline-size: 100%;
      padding: 0;
    }

    .und-selectable-card-group__items {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-selectable-card-group-gap, var(--und-space-3, 0.75rem));
    }

    .und-selectable-card-group--vertical .und-selectable-card-group__items {
      flex-flow: column nowrap;
    }

    /* The element's group error sits apart from the cards. */
    und-selectable-card-group > .und-field__error {
      margin-block-start: 0;
    }
  }
`;
