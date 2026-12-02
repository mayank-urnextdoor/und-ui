// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/selectable-card.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (selectable-card.css). */
export const selectableCardStyles = css`
  @layer und.components {
    .und-selectable-card {
      position: relative;
      box-sizing: border-box;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0.125rem var(--und-control-gap, 0.5rem);
      align-items: start;
      padding: var(--und-selectable-card-padding, var(--und-inset-card, 1rem));
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d6d8dd);
      border-radius: var(--und-selectable-card-radius, var(--und-shape-card, 0.75rem));
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
      transition:
        border-color var(--und-motion-hover, 130ms) ease,
        background-color var(--und-motion-hover, 130ms) ease;
    }

    .und-selectable-card > :not(.und-selectable-card__control) {
      grid-column: 1;
    }

    .und-selectable-card__control {
      grid-area: 1 / 2 / span 2;
      position: relative;
      z-index: 1;
      display: inline-grid;
      place-items: center;
      min-block-size: var(--und-target-min, 24px);
      min-inline-size: var(--und-target-min, 24px);
    }

    .und-selectable-card__input {
      box-sizing: border-box;
      inline-size: var(--und-selectable-card-indicator-size, 1.125rem);
      block-size: var(--und-selectable-card-indicator-size, 1.125rem);
      margin: 0;
      border: var(--und-border-width-thick, 2px) solid var(--und-border-control, #898c96);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      cursor: pointer;
      appearance: none;
    }

    .und-selectable-card__input[type='checkbox'] {
      border-radius: 0.25rem;
    }

    .und-selectable-card__input:checked {
      border-color: var(--und-accent-solid, #504bf2);
      background: var(--und-accent-solid, #504bf2);
      box-shadow: inset 0 0 0 0.1875rem var(--und-bg-surface, #fff);
    }

    .und-selectable-card__input:focus-visible {
      outline: 2px solid transparent;
    }

    .und-selectable-card__label {
      font-weight: var(--und-font-weight-semibold, 600);
      cursor: pointer;
      overflow-wrap: anywhere;
    }

    /* The label's box stretches over the whole card. */
    .und-selectable-card__label::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }

    .und-selectable-card .und-field__description {
      position: relative;
    }

    .und-selectable-card:hover {
      border-color: var(--und-border-control-hover, #7d808a);
    }

    .und-selectable-card:has(.und-selectable-card__input:checked) {
      border-color: var(--und-accent-solid, #504bf2);
      background: var(--und-accent-bg, #eff2fe);
      box-shadow: inset 0 0 0 var(--und-border-width, 1px) var(--und-accent-solid, #504bf2);
    }

    .und-selectable-card:has(.und-selectable-card__input:focus-visible) {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-selectable-card:has(.und-selectable-card__input[aria-invalid='true']) {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    /* A disabled card dims its control and title, not its description (which stays readable). */
    .und-selectable-card:has(.und-selectable-card__input:disabled) {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-selectable-card:has(.und-selectable-card__input:disabled)
      :is(.und-selectable-card__control, .und-selectable-card__label) {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-selectable-card:has(.und-selectable-card__input:disabled) .und-selectable-card__label,
    .und-selectable-card:has(.und-selectable-card__input:disabled) .und-selectable-card__input {
      cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
      .und-selectable-card {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-selectable-card,
      .und-selectable-card:hover {
        border-color: CanvasText;
      }

      .und-selectable-card__input,
      .und-selectable-card__input:checked {
        border-color: CanvasText;
        background: Canvas;
        forced-color-adjust: none;
      }

      .und-selectable-card__input:checked {
        background: Highlight;
        box-shadow: inset 0 0 0 0.1875rem Canvas;
      }

      .und-selectable-card:has(.und-selectable-card__input:checked) {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
        border-color: Highlight;
        box-shadow: none;
      }

      .und-selectable-card:has(.und-selectable-card__input:focus-visible) {
        outline-color: Highlight;
      }

      .und-selectable-card:has(.und-selectable-card__input:disabled) {
        border-color: GrayText;
      }
    }
  }

  /* Before upgrade: reserve a card's height so nothing shifts. */
  @layer und.base {
    und-selectable-card:not(:defined) {
      display: block;
      min-block-size: 4.5rem;
    }
  }
`;
