/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-lightbox`, on top of the dialog styles. The image
 * floats over the dimmed, lightly blurred page (no solid stage by default).
 * The counter and the round buttons float over the image on dark pill
 * backings: counter and close at the top, Previous and Next centred on the
 * sides. The caption sits in a dark band along the bottom edge. The control
 * colours are local custom properties because they stay dark in light and
 * dark themes.
 */
export const lightboxStyles = css`
  @layer und.components {
    .dialog {
      --_bg: var(--und-lightbox-bg, transparent);
      --_fg: var(--und-lightbox-fg, #fff);
      --_control-bg: var(--und-lightbox-control-bg, color-mix(in srgb, #000 75%, transparent));
      --_control-size: 2.25rem;

      position: relative;
      background: var(--_bg);
      box-shadow: none;
      color: var(--_fg);
    }

    .dialog::backdrop {
      backdrop-filter: var(--und-lightbox-backdrop-filter, blur(2px));
    }

    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      border: 0;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .bar {
      position: absolute;
      inset-block-start: var(--und-space-3, 0.75rem);
      inset-inline: var(--und-space-3, 0.75rem);
      z-index: 1;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: flex-end;
      pointer-events: none;
    }

    .bar > * {
      pointer-events: auto;
    }

    .counter {
      display: inline-flex;
      align-items: center;
      block-size: var(--_control-size);
      margin-inline-end: auto;
      padding-inline: var(--und-space-3, 0.75rem);
      border-radius: var(--und-radius-full, 9999px);
      background: var(--_control-bg);
      font-variant-numeric: tabular-nums;
    }

    .control,
    .close {
      display: inline-grid;
      flex: none;
      place-items: center;
      box-sizing: border-box;
      inline-size: var(--_control-size);
      block-size: var(--_control-size);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-full, 9999px);
      background: var(--_control-bg);
      color: var(--_fg);
      font: inherit;
      cursor: pointer;
    }

    .control:hover,
    .close:hover {
      background: color-mix(in srgb, var(--_control-bg), var(--_fg) 16%);
    }

    .control:active,
    .close:active {
      background: color-mix(in srgb, var(--_control-bg), var(--_fg) 24%);
    }

    .control[aria-disabled='true'] {
      opacity: 0.4;
      cursor: default;
    }

    .control:focus-visible,
    .close:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--_fg);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .control svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
    }

    .stage {
      position: relative;
      display: flex;
      flex: 1 1 auto;
      align-items: stretch;
      min-block-size: 0;
    }

    .stage > .control {
      position: absolute;
      inset-block-start: 50%;
      z-index: 1;
      translate: 0 -50%;
    }

    .stage > [part='previous'] {
      inset-inline-start: var(--und-space-3, 0.75rem);
    }

    .stage > [part='next'] {
      inset-inline-end: var(--und-space-3, 0.75rem);
    }

    .figure {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      align-items: center;
      min-inline-size: 0;
      margin: 0;
    }

    .viewport {
      display: grid;
      flex: 1 1 0;
      place-items: center;
      inline-size: 100%;
      min-block-size: 0;
      overflow: auto;
    }

    .viewport:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--_fg);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    .image {
      display: block;
      max-inline-size: 100%;
      max-block-size: 100%;
      object-fit: contain;
    }

    :host([zoomed]) .image {
      max-inline-size: none;
      max-block-size: none;
      inline-size: 200%;
      cursor: zoom-out;
    }

    :host(:not([zoomed])) .image[data-zoomable] {
      cursor: zoom-in;
    }

    .caption {
      box-sizing: border-box;
      flex: none;
      inline-size: 100%;
      /* Two caption lines tall whatever the caption (as Astryx's band), so the
         photo area keeps its size from one photo to the next. */
      min-block-size: calc(
        var(--und-space-2, 0.5rem) + 2lh + var(--und-space-3, 0.75rem) +
          env(safe-area-inset-bottom, 0px)
      );
      padding-block: var(--und-space-2, 0.5rem)
        calc(var(--und-space-3, 0.75rem) + env(safe-area-inset-bottom, 0px));
      padding-inline: max(var(--und-space-3, 0.75rem), calc((100% - 600px) / 2));
      background: var(--und-lightbox-caption-bg, color-mix(in srgb, #000 90%, transparent));
      text-align: center;
      overflow-wrap: anywhere;
    }

    .error {
      margin: var(--und-space-6, 1.5rem);
      padding: var(--und-space-4, 1rem) var(--und-space-6, 1.5rem);
      border-radius: var(--und-radius-container, 12px);
      background: var(--_control-bg);
      text-align: center;
    }

    :host(:dir(rtl)) .flip svg {
      transform: scaleX(-1);
    }

    [hidden] {
      display: none;
    }

    @media (pointer: coarse) {
      .dialog {
        --_control-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .dialog {
        border: 1px solid CanvasText;
      }

      .control,
      .close,
      .counter {
        border: 1px solid CanvasText;
      }

      .control:focus-visible,
      .close:focus-visible,
      .viewport:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
