// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/slider.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (slider.css). */
export const sliderStyles = css`
  @layer und.components {
    .und-slider {
      --_thumb: var(--und-slider-thumb-size, 1.25rem);
      --_track: var(--und-slider-track-size, 0.375rem);

      position: relative;
      display: grid;
      align-items: center;
      min-block-size: max(var(--_thumb), var(--und-target-min, 24px));
      touch-action: pan-y;
    }

    .und-slider::before,
    .und-slider::after {
      position: absolute;
      inset-block-start: 50%;
      block-size: var(--_track);
      border-radius: 999px;
      content: '';
      translate: 0 -50%;
      pointer-events: none;
    }

    .und-slider::before {
      inset-inline: 0;
      box-sizing: border-box;
      border: 1px solid var(--und-border-control, #898c96);
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-slider::after {
      inset-inline: calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * var(--und-slider-start, 0))
        calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * (1 - var(--und-slider-end, 0)));
      background: var(--und-accent-solid, #504bf2);
    }

    .und-slider__input {
      position: relative;
      z-index: 1;
      grid-area: 1 / 1;
      box-sizing: border-box;
      inline-size: 100%;
      block-size: max(var(--_thumb), var(--und-target-min, 24px));
      margin: 0;
      background: transparent;
      cursor: pointer;
      appearance: none;
    }

    .und-slider__input:focus-visible {
      outline: 2px solid transparent;
    }

    .und-slider__input::-webkit-slider-runnable-track {
      block-size: 100%;
      background: transparent;
    }

    .und-slider__input::-moz-range-track {
      background: transparent;
    }

    .und-slider__input::-webkit-slider-thumb {
      box-sizing: border-box;
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      margin-block-start: calc(
        (max(var(--_thumb), var(--und-target-min, 24px)) - var(--_thumb)) / 2
      );
      border: var(--und-border-width-thick, 2px) solid var(--und-accent-solid, #504bf2);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      cursor: grab;
      pointer-events: auto;
      appearance: none;
    }

    .und-slider__input::-moz-range-thumb {
      box-sizing: border-box;
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      border: var(--und-border-width-thick, 2px) solid var(--und-accent-solid, #504bf2);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      cursor: grab;
      pointer-events: auto;
    }

    .und-slider__input:focus-visible::-webkit-slider-thumb {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-slider__input:focus-visible::-moz-range-thumb {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-slider__input[aria-invalid='true']::-webkit-slider-thumb {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .und-slider__input[aria-invalid='true']::-moz-range-thumb {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .und-slider--range .und-slider__input {
      pointer-events: none;
    }

    .und-slider:has(.und-slider__input:disabled) {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-slider__input:disabled {
      cursor: not-allowed;
    }

    .und-slider__input:disabled::-webkit-slider-thumb {
      cursor: not-allowed;
    }

    .und-slider__input:disabled::-moz-range-thumb {
      cursor: not-allowed;
    }

    @media (pointer: coarse) {
      .und-slider {
        --_thumb: var(--und-slider-thumb-size-coarse, 1.75rem);
      }
    }

    @media (forced-colors: active) {
      .und-slider::before {
        border-color: CanvasText;
        background: Canvas;
      }

      .und-slider::after {
        background: Highlight;
        forced-color-adjust: none;
      }

      .und-slider__input::-webkit-slider-thumb {
        border-color: Highlight;
        background: Canvas;
        forced-color-adjust: none;
      }

      .und-slider__input::-moz-range-thumb {
        border-color: Highlight;
        background: Canvas;
        forced-color-adjust: none;
      }

      .und-slider__input:focus-visible::-webkit-slider-thumb {
        outline-color: CanvasText;
      }

      .und-slider__input:focus-visible::-moz-range-thumb {
        outline-color: CanvasText;
      }

      .und-slider:has(.und-slider__input:disabled) {
        opacity: 1;
      }

      .und-slider:has(.und-slider__input:disabled)::after {
        background: GrayText;
      }
    }
  }

  /* Before upgrade: reserve the label + track height so nothing shifts. */
  @layer und.base {
    und-slider:not(:defined) {
      display: block;
      min-block-size: calc(1.4 * 0.875rem + 0.375rem + 1.5rem);
    }
  }
`;
