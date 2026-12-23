// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/switch.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (switch.css). */
export const switchStyles = css`
  /*
 * .und-switch: the CSS-only twin of <und-switch>. A native checkbox with
 * role="switch" is the track, so it keeps native toggling, form submission
 * and validation; the thumb is decorative.
 *
 *   <div class="und-switch">
 *     <span class="und-switch__control">
 *       <input class="und-switch__input" type="checkbox" role="switch" id="wifi" name="wifi" />
 *       <span class="und-switch__thumb" aria-hidden="true"></span>
 *     </span>
 *     <label class="und-switch__label" for="wifi">Wi-Fi</label>
 *   </div>
 */
  @layer und.components {
    .und-switch {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 0 var(--und-control-gap, 0.5rem);
      align-items: start;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-label-md-size, 0.875rem);
      line-height: 1.4286;
    }

    .und-switch > :not(.und-switch__control) {
      grid-column: 2;
    }

    /* The status message spans the whole row, 8px under it (Astryx). */
    .und-switch > p.und-field__error {
      grid-column: 1 / -1;
      margin-block-start: var(--und-space-2, 0.5rem);
    }

    .und-switch__control {
      --_track-w: var(--und-switch-width, 2.5rem);
      --_track-h: var(--und-switch-height, 1.5rem);
      --_thumb: var(--und-switch-thumb-off, 1rem);
      --_thumb-on: var(--und-switch-thumb-on, 1.25rem);
      --_off: var(--und-switch-off-bg, var(--und-border-control, #898c96));

      position: relative;
      display: inline-grid;
      align-items: center;
      min-block-size: max(1lh, var(--und-target-min, 24px));
    }

    .und-switch__input {
      box-sizing: border-box;
      inline-size: var(--_track-w);
      block-size: var(--_track-h);
      margin: 0;
      border: 0;
      border-radius: 999px;
      background: var(--_off);
      cursor: pointer;
      appearance: none;
      transition:
        background-color var(--und-motion-hover, 130ms) ease,
        border-color var(--und-motion-hover, 130ms) ease;
    }

    @media (hover: hover) and (forced-colors: none) {
      .und-switch__input:hover:not(:checked, :disabled) {
        background: color-mix(in srgb, var(--_off), currentcolor 5%);
      }
    }

    .und-switch__input:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-switch__input:checked {
      background: var(--und-accent-solid, #504bf2);
    }

    @media (hover: hover) and (forced-colors: none) {
      .und-switch__input:checked:hover:not(:disabled) {
        background: color-mix(in srgb, var(--und-accent-solid, #504bf2), currentcolor 15%);
      }
    }

    /* Pressed: the 10% pressed overlay over the track (Astryx --color-overlay-pressed). */
    @media (forced-colors: none) {
      .und-switch__input:active:not(:disabled) {
        background-image: linear-gradient(
          var(--und-bg-pressed, #0000001a),
          var(--und-bg-pressed, #0000001a)
        );
      }
    }

    .und-switch__thumb {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: calc((var(--_track-h) - var(--_thumb)) / 2);
      box-sizing: border-box;
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      pointer-events: none;
      translate: 0 -50%;
      transition-duration: var(--und-duration-fast, 175ms);
      transition-property: inset-inline-start, inline-size, block-size;
      transition-timing-function: var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    .und-switch__input:checked + .und-switch__thumb {
      inset-inline-start: calc(
        var(--_track-w) - var(--_thumb-on) - (var(--_track-h) - var(--_thumb-on)) / 2
      );
      inline-size: var(--_thumb-on);
      block-size: var(--_thumb-on);
    }

    .und-switch__label {
      padding-block: max(0px, calc((var(--und-target-min, 24px) - 1lh) / 2));
      color: var(--und-field-label-color, var(--und-fg-muted, #474747));
      font-weight: var(--und-field-label-weight, var(--und-font-weight-medium, 500));
      cursor: pointer;
      overflow-wrap: anywhere;
    }

    /* Label before the switch (label-position="start"). */
    .und-switch--label-start {
      grid-template-columns: auto auto;
      justify-content: start;
    }

    .und-switch--label-start > .und-switch__control {
      grid-row: 1;
      grid-column: 2;
    }

    .und-switch--label-start > :not(.und-switch__control) {
      grid-column: 1;
    }

    /* Label and switch at opposite ends of the row (label-spacing="spread"). */
    .und-switch--spread {
      grid-template-columns: auto minmax(0, 1fr);
      justify-content: stretch;
    }

    .und-switch--spread.und-switch--label-start {
      grid-template-columns: minmax(0, 1fr) auto;
    }

    .und-switch--spread:not(.und-switch--label-start) > .und-switch__label {
      justify-self: end;
    }

    /* With a description the control centres across both lines (Astryx align=center). */
    .und-switch:has(.und-field__description:not([hidden])) {
      align-items: center;
    }

    .und-switch:has(.und-field__description:not([hidden])) > .und-switch__control {
      grid-row: 1 / span 2;
    }

    .und-switch:has(.und-field__description:not([hidden])) > .und-switch__label {
      padding-block: 0;
    }

    /* Disabled (Astryx Switch): the track fades and the label greys; the description stays readable. */
    .und-switch:has(.und-switch__input:disabled) > .und-switch__control {
      opacity: var(--und-disabled-opacity, 0.5);
    }

    .und-switch:has(.und-switch__input:disabled) > .und-switch__label {
      color: var(--und-fg-disabled, #919191);
    }

    .und-switch:has(.und-switch__input:disabled) .und-switch__input,
    .und-switch:has(.und-switch__input:disabled) .und-switch__label {
      cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
      .und-switch__input,
      .und-switch__thumb {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-switch__input,
      .und-switch__thumb {
        forced-color-adjust: none;
      }

      .und-switch__input,
      .und-switch__input:hover {
        border: 1px solid CanvasText;
        background: Canvas;
      }

      .und-switch__input:focus-visible {
        outline-color: Highlight;
      }

      .und-switch__input:disabled {
        border-color: GrayText;
      }

      .und-switch__input:checked,
      .und-switch__input:checked:hover {
        border-color: Highlight;
        background: Highlight;
      }

      .und-switch__thumb {
        border: 1px solid CanvasText;
        background: CanvasText;
      }

      .und-switch__input:checked + .und-switch__thumb {
        border-color: HighlightText;
        background: HighlightText;
      }

      .und-switch:has(.und-switch__input:disabled) > .und-switch__control {
        opacity: 1;
      }
    }
  }

  @layer und.components {
    /* Coarse pointers: the row and the hit area of the input reach the touch
     target size. The input's own ::before is part of the input for hit testing. */
    @media (pointer: coarse) {
      .und-switch__control {
        min-block-size: max(1lh, var(--und-target-min-coarse, 44px));
        min-inline-size: var(--und-target-min-coarse, 44px);
      }

      .und-switch__input {
        position: relative;
      }

      .und-switch__input::before {
        content: '';
        position: absolute;
        inset: calc((100% - var(--und-target-min-coarse, 44px)) / 2);
      }
    }
  }

  /* Before upgrade: one row, the height of the upgraded control. */
  @layer und.base {
    und-switch:not(:defined) {
      display: block;
      min-block-size: 1.5rem;
      padding-inline-start: calc(2.25rem + 0.5rem);
    }
  }
`;
