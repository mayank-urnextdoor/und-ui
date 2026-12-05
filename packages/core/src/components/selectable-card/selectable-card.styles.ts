// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/selectable-card.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (selectable-card.css). */
export const selectableCardStyles = css`
  @layer und.components {
    .und-selectable-card {
      --_bw: var(--und-border-width, 1px);
      --_ring: var(--und-selectable-card-ring-color, var(--und-accent-solid, #0064e0));

      position: relative;
      box-sizing: border-box;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--und-space-1, 0.25rem) var(--und-space-2, 0.5rem);
      align-items: start;
      padding: calc(
        var(--und-selectable-card-padding, var(--und-inset-card, var(--und-space-4, 1rem))) - var(
            --_bw
          )
      );
      border: var(--_bw) solid var(--und-border-subtle, #05365919);
      border-radius: var(--und-selectable-card-radius, var(--und-shape-card, 12px));
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #0a1317);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: 1.4286;
      cursor: pointer;
      transition:
        box-shadow var(--und-duration-fast, 175ms)
          var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
        border-color var(--und-duration-fast, 175ms)
          var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    /* Hover and press tint the whole card from a layer above its content. */
    .und-selectable-card::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 2;
      border-radius: inherit;
      background-color: var(--_overlay, transparent);
      pointer-events: none;
      transition: background-color var(--und-duration-fast, 175ms)
        var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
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
      border: var(--und-border-width-thick, 2px) solid var(--und-border-control, #647685);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      cursor: pointer;
      appearance: none;
    }

    .und-selectable-card__input[type='checkbox'] {
      border-radius: var(--und-radius-sm, 4px);
    }

    .und-selectable-card__input:checked {
      border-color: var(--_ring);
      background: var(--_ring);
      box-shadow: inset 0 0 0 0.1875rem var(--und-bg-surface, #fff);
    }

    .und-selectable-card__input:focus-visible {
      outline: 2px solid transparent;
    }

    /* Indicator hidden: the input stays (keyboard, forms) but is not drawn. */
    .und-selectable-card--no-indicator,
    und-selectable-card[hide-indicator] > .und-selectable-card {
      grid-template-columns: minmax(0, 1fr);
    }

    .und-selectable-card--no-indicator .und-selectable-card__control,
    und-selectable-card[hide-indicator] > .und-selectable-card .und-selectable-card__control {
      position: absolute;
      inset-block-start: 0;
      inset-inline-end: 0;
      opacity: 0;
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
      margin: 0;
      color: var(--und-fg-muted, #445564);
    }

    .und-selectable-card:has(.und-selectable-card__input:checked) {
      border-color: var(--_ring);
      box-shadow: inset 0 0 0 2px var(--_ring);
    }

    .und-selectable-card:has(.und-selectable-card__input:focus-visible) {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
      outline-offset: var(--und-focus-offset, 3px);
    }

    .und-selectable-card:has(.und-selectable-card__input[aria-invalid='true']) {
      border-color: var(--und-status-danger-fg, #c4112f);
    }

    /* A disabled card dims its control and title, not its description (which stays readable). */
    .und-selectable-card:has(.und-selectable-card__input:disabled) {
      cursor: default;
    }

    .und-selectable-card:has(.und-selectable-card__input:disabled)
      :is(.und-selectable-card__control, .und-selectable-card__label) {
      opacity: var(--und-disabled-opacity, 0.5);
    }

    .und-selectable-card:has(.und-selectable-card__input:disabled) .und-selectable-card__label,
    .und-selectable-card:has(.und-selectable-card__input:disabled) .und-selectable-card__input {
      cursor: default;
    }

    @media (hover: hover) {
      .und-selectable-card:hover:not(:has(.und-selectable-card__input:disabled)) {
        --_overlay: var(
          --und-selectable-card-overlay-hover,
          color-mix(in srgb, var(--und-fg-default, #0a1317) 5%, transparent)
        );
      }
    }

    .und-selectable-card:active:not(:has(.und-selectable-card__input:disabled)) {
      --_overlay: var(
        --und-selectable-card-overlay-pressed,
        color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent)
      );
    }

    @media (prefers-reduced-motion: reduce) {
      .und-selectable-card,
      .und-selectable-card::before {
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
