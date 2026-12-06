/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-carousel`. */
export const carouselStyles = css`
  @layer und.components {
    :host {
      --_gap: var(--und-carousel-gap, var(--und-space-2, 0.5rem));
      --_pad: var(--und-carousel-padding, 0px);
      --_peek: 0px;
      --_fade: var(--und-carousel-fade-size, var(--und-space-1, 0.25rem));

      display: block;
      min-inline-size: 0;
      max-inline-size: 100%;
      color: var(--und-fg-default, #1b1d22);
    }

    :host([peek]) {
      --_peek: var(--und-carousel-peek, var(--und-space-12, 3rem));
    }

    :host([hidden]) {
      display: none;
    }

    .stage {
      position: relative;
    }

    .viewport {
      position: relative;
      overflow: hidden;
      border-radius: var(--und-carousel-radius, var(--und-radius-container, 0.75rem));
      touch-action: pan-y pinch-zoom;
    }

    ::slotted([hidden]) {
      display: none !important;
    }

    ::slotted([data-und-fade]) {
      animation: und-carousel-in var(--und-duration-fast, 175ms)
        var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @keyframes und-carousel-in {
      from {
        opacity: 0;
      }
    }

    /* ------------------------------------------------------ scroll layout */

    :host([layout='scroll']) .viewport {
      display: flex;
      gap: var(--_gap);
      align-items: stretch;
      /* 1px allowance so selection rings on slides are not clipped. */
      margin-block-end: -1px;
      padding-block-end: 1px;
      padding-inline: var(--_pad);
      overflow: auto hidden;
      border-radius: 0;
      overscroll-behavior-x: contain;
      scroll-behavior: smooth;
      scroll-padding-inline: var(--_pad);
      scrollbar-width: none;
      touch-action: auto;
    }

    :host([layout='scroll']) .viewport::-webkit-scrollbar {
      display: none;
    }

    :host([layout='scroll'][snap]) .viewport {
      scroll-snap-type: x mandatory;
    }

    :host([layout='scroll']) ::slotted(*) {
      flex: 0 0 auto;
      min-inline-size: 0;
      scroll-snap-align: start;
    }

    :host([layout='scroll']) .per-view ::slotted(*) {
      box-sizing: border-box;
      flex-basis: calc(
        (100% - (var(--_und-per-view, 1) - 1) * var(--_gap) - var(--_peek)) /
          var(--_und-per-view, 1)
      );
    }

    .viewport.fade-start {
      mask-image: linear-gradient(to right, transparent 0, rgb(0 0 0 / 30%) 2px, #000 var(--_fade));
    }

    .viewport.fade-end {
      mask-image: linear-gradient(to left, transparent 0, rgb(0 0 0 / 30%) 2px, #000 var(--_fade));
    }

    .viewport.fade-start.fade-end {
      mask-image: linear-gradient(
        to right,
        transparent 0,
        rgb(0 0 0 / 30%) 2px,
        #000 var(--_fade),
        #000 calc(100% - var(--_fade)),
        rgb(0 0 0 / 30%) calc(100% - 2px),
        transparent 100%
      );
    }

    .viewport.fade-start:dir(rtl) {
      mask-image: linear-gradient(to left, transparent 0, rgb(0 0 0 / 30%) 2px, #000 var(--_fade));
    }

    .viewport.fade-end:dir(rtl) {
      mask-image: linear-gradient(to right, transparent 0, rgb(0 0 0 / 30%) 2px, #000 var(--_fade));
    }

    .viewport.fade-start.fade-end:dir(rtl) {
      mask-image: linear-gradient(
        to right,
        transparent 0,
        rgb(0 0 0 / 30%) 2px,
        #000 var(--_fade),
        #000 calc(100% - var(--_fade)),
        rgb(0 0 0 / 30%) calc(100% - 2px),
        transparent 100%
      );
    }

    .viewport:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    /* ------------------------------------------------------------ controls */

    .controls {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-block-start: var(--und-carousel-controls-margin, var(--und-space-3, 0.75rem));
    }

    .controls.is-empty,
    .rotation:not(.has-rotation) {
      display: none;
    }

    .rotation {
      display: flex;
      justify-content: flex-end;
      margin-block-end: var(--und-carousel-controls-margin, var(--und-space-2, 0.5rem));
    }

    .picker {
      display: flex;
      flex-wrap: wrap;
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

    /* Round pills floating over the slide edges. */
    .step,
    .rotate {
      inline-size: var(--und-carousel-button-size, 1.75rem);
      block-size: var(--und-carousel-button-size, 1.75rem);
      border-radius: var(--und-radius-full, 9999px);
      background: var(--und-bg-raised, #fff);
      box-shadow: var(--und-shadow-2, 0 2px 4px 0 #13151f0f, 0 4px 12px 0 #13151f1a);
      color: var(--und-fg-default, #1b1d22);
      transition:
        opacity var(--und-duration-fast, 175ms) var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
        background-color var(--und-motion-hover, 100ms) ease;
    }

    .step {
      position: absolute;
      inset-block-start: 50%;
      z-index: 1;
      translate: 0 -50%;
    }

    .step-start {
      inset-inline-start: var(--und-space-2, 0.5rem);
    }

    .step-end {
      inset-inline-end: var(--und-space-2, 0.5rem);
    }

    /* The hover and pressed tints are translucent, so they layer over the raised fill. */
    .step:hover:not([aria-disabled='true']),
    .rotate:hover {
      background-image: linear-gradient(
        var(--und-bg-hover, #0000000f),
        var(--und-bg-hover, #0000000f)
      );
    }

    .step:active:not([aria-disabled='true']),
    .rotate:active {
      background-image: linear-gradient(
        var(--und-bg-pressed, #0000001a),
        var(--und-bg-pressed, #0000001a)
      );
    }

    /* At an edge the button steps aside, unless keyboard focus is on it. */
    .step[aria-disabled='true']:not(:focus-visible) {
      opacity: 0;
      pointer-events: none;
    }

    .step[aria-disabled='true'] {
      cursor: not-allowed;
    }

    .step svg,
    .rotate svg {
      inline-size: 1rem;
      block-size: 1rem;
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

    /* Pagination dots: a small dot, the current one a wider pill. */
    .dot::before {
      box-sizing: border-box;
      inline-size: var(--und-carousel-dot-size, 0.375rem);
      block-size: var(--und-carousel-dot-size, 0.375rem);
      border-radius: var(--und-radius-full, 9999px);
      background: var(--und-border-control, #8b8d98);
      content: '';
      transition:
        inline-size var(--und-duration-fast, 175ms)
          var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
        background-color var(--und-duration-fast, 175ms) ease;
    }

    .dot:hover::before {
      background: var(--und-fg-muted, #4a5059);
    }

    .dot[aria-selected='true']::before,
    .dot[aria-current='true']::before {
      inline-size: calc(var(--und-carousel-dot-size, 0.375rem) * 3);
      background: var(--und-fg-default, #1b1d22);
    }

    @media (prefers-reduced-motion: reduce) {
      ::slotted([data-und-fade]) {
        animation: none;
      }

      .step,
      .rotate,
      .dot::before {
        transition: none;
      }

      :host([layout='scroll']) .viewport {
        scroll-behavior: auto;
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
        border: 1px solid ButtonText;
        background: ButtonFace;
        color: ButtonText;
      }

      .dot::before {
        border: 1px solid ButtonText;
        background: ButtonFace;
      }

      .dot[aria-selected='true']::before,
      .dot[aria-current='true']::before {
        background: Highlight;
      }
    }
  }
`;
