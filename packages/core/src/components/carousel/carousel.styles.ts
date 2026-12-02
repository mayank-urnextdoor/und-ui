import { css } from 'lit';

/** Shadow styles for `und-carousel`. */
export const carouselStyles = css`
  @layer und.components {
    :host {
      display: block;
      color: var(--und-fg-default, #1b1d22);
    }

    :host([hidden]) {
      display: none;
    }

    .viewport {
      position: relative;
      overflow: hidden;
      border-radius: var(--und-carousel-radius, var(--und-radius-control, 0.5rem));
      touch-action: pan-y pinch-zoom;
    }

    ::slotted([hidden]) {
      display: none !important;
    }

    ::slotted([data-und-active]) {
      animation: und-carousel-in var(--und-duration-fast, 200ms) ease-out;
    }

    @keyframes und-carousel-in {
      from {
        opacity: 0;
      }
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-carousel-controls-gap, 0.5rem);
      align-items: center;
      justify-content: center;
      margin-block-start: var(--und-carousel-controls-margin, 0.75rem);
    }

    .rotation {
      margin-block-end: var(--und-carousel-controls-margin, 0.75rem);
    }

    .rotation:not(.has-rotation) {
      display: none;
    }

    .picker {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
      align-items: center;
      justify-content: center;
    }

    button {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-inline-size: var(--und-target-min, 24px);
      min-block-size: var(--und-target-min, 24px);
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    button:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .step,
    .rotate {
      border: var(--und-border-width, 1px) solid var(--und-border-default, #b9bdc7);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      inline-size: var(--und-carousel-button-size, 2.25rem);
      block-size: var(--und-carousel-button-size, 2.25rem);
    }

    .step:hover:not([aria-disabled='true']),
    .rotate:hover {
      background: var(--und-bg-muted, #eceef2);
    }

    .step[aria-disabled='true'] {
      color: var(--und-fg-muted, #4a5059);
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.5);
    }

    .step svg,
    .rotate svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
      fill: none;
      stroke: currentcolor;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-width: 2;
    }

    .rotate svg .fill {
      fill: currentcolor;
      stroke: none;
    }

    .step:dir(rtl) svg {
      transform: scaleX(-1);
    }

    .dot {
      position: relative;
    }

    .dot::before {
      box-sizing: border-box;
      inline-size: var(--und-carousel-dot-size, 0.75rem);
      block-size: var(--und-carousel-dot-size, 0.75rem);
      border: 2px solid var(--und-accent-solid, #4a45d1);
      border-radius: 50%;
      content: '';
    }

    .dot[aria-selected='true']::before,
    .dot[aria-current='true']::before {
      background: var(--und-accent-solid, #4a45d1);
    }

    @media (prefers-reduced-motion: reduce) {
      ::slotted([data-und-active]) {
        animation: none;
      }
    }

    @media (pointer: coarse) {
      button {
        min-inline-size: var(--und-target-min-coarse, 44px);
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .step,
      .rotate {
        border-color: ButtonText;
        background: ButtonFace;
        color: ButtonText;
      }

      .dot::before {
        border-color: ButtonText;
      }

      .dot[aria-selected='true']::before,
      .dot[aria-current='true']::before {
        background: Highlight;
      }
    }
  }
`;
