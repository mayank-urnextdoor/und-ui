// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/form-field.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to the rest of `@und-ui/css` (form-field.css). */
export const errorSummaryStyles = css`
  /* Error summary (GOV.UK pattern): focus moves here after a failed submit. */
  @layer und.components {
    .und-error-summary {
      padding: var(--und-inset-card, 1rem);
      border: var(--und-border-width-thick, 2px) solid var(--und-status-danger-fg, #b81e27);
      border-radius: var(--und-shape-control, 0.375rem);
      color: var(--und-fg-default, #23252c);
    }

    .und-error-summary[hidden] {
      display: none;
    }

    .und-error-summary:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-error-summary__title {
      margin: 0 0 0.5rem;
      font-size: var(--und-text-heading-sm-size, 1.125rem);
      font-weight: 700;
      line-height: var(--und-text-heading-sm-lh, 1.4);
    }

    .und-error-summary__list {
      margin: 0;
      line-height: 1.5;
      padding-inline-start: 1.25rem;
    }

    .und-error-summary__list a {
      display: inline-block;
      min-block-size: var(--und-target-min, 24px);
      padding-block: 0.125rem;
      color: var(--und-status-danger-fg, #b81e27);
      font-weight: 600;
      text-decoration: underline;
    }

    .und-error-summary__list a:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }
  }
`;
