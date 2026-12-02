import { css } from 'lit';

/**
 * Shadow styles for `und-lightbox`, on top of the dialog styles: a full-screen
 * dark stage, image, caption and side controls. The stage colours are local
 * custom properties because the surface is dark in light and dark themes.
 */
export const lightboxStyles = css`
  @layer und.components {
    .dialog {
      --_bg: var(--und-lightbox-bg, #0b0d16);
      --_fg: var(--und-lightbox-fg, #fff);

      position: relative;
      background: var(--_bg);
      color: var(--_fg);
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
      display: flex;
      flex: none;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: flex-end;
      padding: var(--und-space-3, 0.75rem);
    }

    .counter {
      margin-inline-end: auto;
      font-size: 0.875rem;
      font-variant-numeric: tabular-nums;
    }

    .control {
      display: inline-grid;
      flex: none;
      place-items: center;
      box-sizing: border-box;
      inline-size: 2.75rem;
      block-size: 2.75rem;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control, 0.375rem);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .control:hover,
    .close:hover {
      background: color-mix(in srgb, var(--_fg) 16%, transparent);
    }

    .control[aria-disabled='true'] {
      opacity: 0.4;
      cursor: default;
    }

    .control:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--_fg);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    .control svg {
      inline-size: 1.5rem;
      block-size: 1.5rem;
    }

    .close {
      inline-size: 2.75rem;
      block-size: 2.75rem;
      margin: 0;
      color: inherit;
    }

    .close:focus-visible {
      outline-color: var(--_fg);
    }

    .stage {
      position: relative;
      display: flex;
      flex: 1 1 auto;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-block-size: 0;
      padding-inline: var(--und-space-2, 0.5rem);
    }

    .figure {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      gap: var(--und-space-3, 0.75rem);
      align-items: center;
      min-inline-size: 0;
      max-block-size: 100%;
      margin: 0;
    }

    .viewport {
      display: grid;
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
      max-block-size: calc(100dvh - 12rem);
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
      max-inline-size: 60ch;
      padding-block-end: var(--und-space-3, 0.75rem);
      text-align: center;
      overflow-wrap: anywhere;
    }

    .error {
      padding: var(--und-space-6, 1.5rem);
      text-align: center;
    }

    :host(:dir(rtl)) .flip svg {
      transform: scaleX(-1);
    }

    [hidden] {
      display: none;
    }

    @media (max-width: 40rem) {
      .stage {
        flex-wrap: wrap;
        justify-content: center;
      }

      .figure {
        order: -1;
        flex-basis: 100%;
      }
    }

    @media (forced-colors: active) {
      .dialog {
        border: 1px solid CanvasText;
      }

      .control:focus-visible,
      .viewport:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
