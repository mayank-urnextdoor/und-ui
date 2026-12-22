// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/selectable-card.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (selectable-card.css). */
export const selectableCardStyles = css`
  @layer und.components {
    .und-selectable-card {
      --_bw: var(--und-border-width, 1px);
      --_ring: var(--und-selectable-card-ring-color, var(--und-accent-solid, #1b1b1b));
      --_elevation: 0 0 #0000;

      position: relative;
      box-sizing: border-box;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--und-space-1, 0.25rem) var(--und-space-2, 0.5rem);
      align-items: start;
      padding: calc(var(--und-selectable-card-padding, var(--und-space-3, 0.75rem)) - var(--_bw));
      border: var(--_bw) solid var(--_border, var(--und-border-subtle, #00000014));
      border-radius: var(--und-selectable-card-radius, var(--und-shape-card, 12px));
      background: var(--_bg, var(--und-bg-surface, #fff));
      box-shadow: var(--_elevation);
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
      grid-column: 2;
    }

    /* The indicator sits at the start, across the card's rows (Astryx renderIndicator). */
    .und-selectable-card__control {
      position: relative;
      z-index: 1;
      display: inline-grid;
      grid-area: 1 / 1;
      place-items: center;
      min-block-size: var(--und-target-min, 24px);
      min-inline-size: var(--und-target-min, 24px);
    }

    /* Same indicator as CheckboxIndicator / RadioIndicator: 24px, control edge. */
    .und-selectable-card__input {
      box-sizing: border-box;
      grid-area: 1 / 1;
      inline-size: var(--und-selectable-card-indicator-size, 1.5rem);
      block-size: var(--und-selectable-card-indicator-size, 1.5rem);
      margin: 0;
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      cursor: pointer;
      appearance: none;
    }

    .und-selectable-card__input[type='checkbox'] {
      border-radius: var(--und-checkbox-radius, var(--und-radius-inner, 0.375rem));
    }

    .und-selectable-card__input:checked {
      border-color: var(--und-accent-solid, #1b1b1b);
      background: var(--und-accent-solid, #1b1b1b);
    }

    .und-selectable-card__input[type='radio']:checked {
      background: radial-gradient(
        circle closest-side,
        var(--und-fg-on-accent, #fff) 0 44.5%,
        var(--und-accent-solid, #1b1b1b) 46.5%
      );
    }

    /* The checkbox mark, 14/24 of the box. */
    .und-selectable-card__icon {
      box-sizing: border-box;
      grid-area: 1 / 1;
      inline-size: calc(var(--und-selectable-card-indicator-size, 1.5rem) * 7 / 12);
      block-size: calc(var(--und-selectable-card-indicator-size, 1.5rem) * 7 / 12);
      color: var(--und-fg-on-accent, #fff);
      fill: none;
      stroke: currentcolor;
      stroke-width: 2.4;
      stroke-linecap: round;
      stroke-linejoin: round;
      pointer-events: none;
    }

    .und-selectable-card__input:not([type='checkbox']:checked) + .und-selectable-card__icon {
      display: none;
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
      min-block-size: var(--und-target-min, 24px);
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
      color: var(--und-fg-muted, #474747);
    }

    /* Rich content (child elements) draws its own type; the label only wraps it. */
    .und-selectable-card--content .und-selectable-card__label {
      min-block-size: 0;
      font-weight: var(--und-font-weight-normal, 400);
    }

    .und-selectable-card:has(.und-selectable-card__input:checked) {
      border-color: var(--_ring);
      box-shadow:
        inset 0 0 0 2px var(--_ring),
        var(--_elevation);
    }

    /* Resting shadow (elevation); the selection ring layers on top. */
    :is(
      .und-selectable-card--elevation-low,
      und-selectable-card[elevation='low'] > .und-selectable-card
    ) {
      --_elevation: var(--und-shadow-1, 0 2px 4px #0000000d, 0 4px 8px #0000001a);
    }

    :is(
      .und-selectable-card--elevation-med,
      und-selectable-card[elevation='med'] > .und-selectable-card
    ) {
      --_elevation: var(--und-shadow-2, 0 2px 4px #0000000d, 0 4px 12px #0000001a);
    }

    :is(
      .und-selectable-card--elevation-high,
      und-selectable-card[elevation='high'] > .und-selectable-card
    ) {
      --_elevation: var(--und-shadow-3, 0 4px 6px #0000001a, 0 12px 24px #00000026);
    }

    /* Colour fills (Astryx variant): the tone background, the tone edge as the selection ring. */
    :is(.und-selectable-card--blue, und-selectable-card[color='blue'] > .und-selectable-card) {
      --_bg: var(--und-tone-blue-bg);
      --_border: transparent;
      --_ring: var(--und-tone-blue-border);
    }

    :is(.und-selectable-card--cyan, und-selectable-card[color='cyan'] > .und-selectable-card) {
      --_bg: var(--und-tone-cyan-bg);
      --_border: transparent;
      --_ring: var(--und-tone-cyan-border);
    }

    :is(.und-selectable-card--green, und-selectable-card[color='green'] > .und-selectable-card) {
      --_bg: var(--und-tone-green-bg);
      --_border: transparent;
      --_ring: var(--und-tone-green-border);
    }

    :is(.und-selectable-card--orange, und-selectable-card[color='orange'] > .und-selectable-card) {
      --_bg: var(--und-tone-orange-bg);
      --_border: transparent;
      --_ring: var(--und-tone-orange-border);
    }

    :is(.und-selectable-card--pink, und-selectable-card[color='pink'] > .und-selectable-card) {
      --_bg: var(--und-tone-pink-bg);
      --_border: transparent;
      --_ring: var(--und-tone-pink-border);
    }

    :is(.und-selectable-card--purple, und-selectable-card[color='purple'] > .und-selectable-card) {
      --_bg: var(--und-tone-purple-bg);
      --_border: transparent;
      --_ring: var(--und-tone-purple-border);
    }

    :is(.und-selectable-card--red, und-selectable-card[color='red'] > .und-selectable-card) {
      --_bg: var(--und-tone-red-bg);
      --_border: transparent;
      --_ring: var(--und-tone-red-border);
    }

    :is(.und-selectable-card--teal, und-selectable-card[color='teal'] > .und-selectable-card) {
      --_bg: var(--und-tone-teal-bg);
      --_border: transparent;
      --_ring: var(--und-tone-teal-border);
    }

    :is(.und-selectable-card--yellow, und-selectable-card[color='yellow'] > .und-selectable-card) {
      --_bg: var(--und-tone-yellow-bg);
      --_border: transparent;
      --_ring: var(--und-tone-yellow-border);
    }

    :is(.und-selectable-card--gray, und-selectable-card[color='gray'] > .und-selectable-card) {
      --_bg: var(--und-tone-gray-bg);
      --_border: transparent;
      --_ring: var(--und-tone-gray-border);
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
