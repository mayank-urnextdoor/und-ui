// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/input-group.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (input-group.css). */
export const inputGroupStyles = css`
  @layer und.components {
    .und-input-group {
      display: flex;
      align-items: stretch;
      min-inline-size: 0;
    }

    .und-input-group > .und-text-field {
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .und-input-group__addon {
      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      align-items: center;
      max-inline-size: 50%;
      padding-inline: var(--und-control-padding-x, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      background: var(--und-bg-muted, #f1f2f6);
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
      overflow-wrap: anywhere;
    }

    .und-input-group__addon--action {
      padding: 0;
      background: transparent;
      color: var(--und-fg-default, #23252c);
    }

    /* Neighbours share one border line and only the outer corners are round. */
    .und-input-group > :not(:first-child) {
      margin-inline-start: calc(-1 * var(--und-border-width, 1px));
    }

    .und-input-group > :first-child:not(:last-child),
    .und-input-group > :not(:first-child):not(:last-child) {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }

    .und-input-group > :not(:first-child) {
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }

    .und-input-group > :first-child {
      border-start-start-radius: var(--und-shape-control, 0.375rem);
      border-end-start-radius: var(--und-shape-control, 0.375rem);
    }

    .und-input-group > :last-child {
      border-start-end-radius: var(--und-shape-control, 0.375rem);
      border-end-end-radius: var(--und-shape-control, 0.375rem);
    }

    .und-input-group > :first-child:not(:last-child) {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }

    .und-input-group > .und-text-field:focus-within {
      position: relative;
      z-index: 1;
    }

    @media (forced-colors: active) {
      .und-input-group__addon {
        border-color: CanvasText;
        background: Canvas;
        color: CanvasText;
      }
    }
  }
`;
