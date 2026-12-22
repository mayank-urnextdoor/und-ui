// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/slider.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (slider.css). */
export const sliderStyles = css`
  /*
 * .und-slider: the CSS-only twin of <und-slider>. Native <input type="range">
 * elements carry the semantics (role slider, keyboard, mobile screen-reader
 * gestures, form value); this file only restyles their track and thumb.
 *
 *   <div class="und-field">
 *     <label class="und-field__label" for="vol">Volume</label>
 *     <div class="und-slider" style="--und-slider-end: 0.4">
 *       <input class="und-slider__input" type="range" id="vol" name="vol" value="40" />
 *     </div>
 *   </div>
 *
 * The filled range runs from --und-slider-start to --und-slider-end (ratios
 * 0..1 of the track). Without script, set them inline or leave the fill out.
 * Range mode: .und-slider--range with two inputs (start, then end).
 */
  @layer und.components {
    .und-slider {
      --_thumb: var(--und-slider-thumb-size, 1.25rem);
      --_track: var(--und-slider-track-size, 0.25rem);

      position: relative;
      display: grid;
      align-items: center;
      min-block-size: var(--_thumb);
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
      background: var(--und-slider-track-bg, var(--und-accent-bg-hover, #c9c9c9));
    }

    .und-slider::after {
      inset-inline: calc(
          (var(--_thumb) / 2) * min(1, var(--und-slider-start, 0) * 1000) + (100% - var(--_thumb)) *
            var(--und-slider-start, 0)
        )
        calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * (1 - var(--und-slider-end, 0)));
      background: var(--und-accent-solid, #504bf2);
    }

    /* The track and the optional value text (value-display="text"). */
    .und-slider__row {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-inline-size: 0;
    }

    .und-slider__row > .und-slider {
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .und-slider__value {
      flex: none;
      min-inline-size: 2.8125rem;
      color: var(--und-fg-default, #000);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-variant-numeric: tabular-nums;
      line-height: var(--und-field-label-lh, 1.4286);
    }

    .und-slider__value[hidden],
    .und-slider__marks[hidden] {
      display: none;
    }

    /* Marks: ticks on the track, labels under it (room made below the slider). */
    .und-slider--marks {
      margin-block-end: 1.5rem;
    }

    .und-slider__marks {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .und-slider__mark {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * var(--_at, 0) - 1px);
      inline-size: 2px;
      block-size: 0.5rem;
      border-radius: 999px;
      background: var(--und-slider-track-bg, var(--und-accent-bg-hover, #c9c9c9));
      translate: 0 -50%;
    }

    .und-slider__mark--active {
      background: var(--und-accent-solid, #1b1b1b);
    }

    .und-slider__mark-label {
      position: absolute;
      inset-block-start: calc(50% + 0.5rem + 0.375rem);
      inset-inline-start: 50%;
      inline-size: 4rem;
      margin-inline-start: -2rem;
      color: var(--und-fg-muted, #474747);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-field-supporting-lh, 1.6667);
      text-align: center;
      white-space: nowrap;
    }

    .und-slider__input {
      position: relative;
      z-index: 1;
      grid-area: 1 / 1;
      box-sizing: border-box;
      inline-size: 100%;

      /* A 24px hit target (WCAG 2.5.8) that overhangs the 20px row equally. */
      block-size: max(var(--_thumb), var(--und-target-min, 24px));
      margin: calc((var(--_thumb) - max(var(--_thumb), var(--und-target-min, 24px))) / 2) 0;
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
      border: 0;
      border-radius: 50%;
      background: var(--und-accent-solid, #504bf2);
      transition: background-color var(--und-duration-fast, 175ms) ease;
      cursor: grab;
      pointer-events: auto;
      appearance: none;
    }

    .und-slider__input::-moz-range-thumb {
      box-sizing: border-box;
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      border: 0;
      border-radius: 50%;
      background: var(--und-accent-solid, #504bf2);
      transition: background-color var(--und-duration-fast, 175ms) ease;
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
      background: var(--und-status-danger-fg, #b81e27);
    }

    .und-slider__input[aria-invalid='true']::-moz-range-thumb {
      background: var(--und-status-danger-fg, #b81e27);
    }

    .und-slider--range .und-slider__input {
      pointer-events: none;
    }

    .und-slider:has(.und-slider__input:disabled) {
      opacity: var(--und-disabled-opacity, 0.5);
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
        box-sizing: border-box;
        border: 1px solid CanvasText;
        background: Canvas;
      }

      .und-slider::after {
        background: Highlight;
        forced-color-adjust: none;
      }

      .und-slider__input::-webkit-slider-thumb {
        border: 1px solid Canvas;
        background: Highlight;
        forced-color-adjust: none;
      }

      .und-slider__input::-moz-range-thumb {
        border: 1px solid Canvas;
        background: Highlight;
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
