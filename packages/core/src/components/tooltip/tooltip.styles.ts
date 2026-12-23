/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-tooltip`. The host is the bubble (a manual popover in
 * the top layer). `@und-ui/css` (`.und-tooltip`) reads the same custom
 * properties. Surface: the inverted surface the toast also paints, container
 * radius, body text, no shadow. Motion: fade in at `motion.menu-enter` (as popovers),
 * sliding one small step from the trigger side while scaling 0.95 -> 1; exit
 * is instant. The entrance is a keyframe animation rather than a
 * `@starting-style` transition: Firefox does not start that transition after
 * a programmatic `showPopover()` until something else restyles the page.
 */
export const tooltipStyles = css`
  @layer und.components {
    :host {
      --_spatial: var(--und-motion-spatial, 1);
      --_step: calc(var(--und-space-1, 0.25rem) * var(--_spatial));
      --_dx: 0px;
      --_dy: var(--_step);

      box-sizing: border-box;
      inset: auto;
      inline-size: max-content;
      max-inline-size: min(var(--und-tooltip-max-width, 18.75rem), calc(100vw - 1rem));
      margin: 0;
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      overflow: visible;
      border: 0;
      border-radius: var(--und-tooltip-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-inverse, #0a1317);
      color: var(--und-fg-inverse, #fff);
      box-shadow: none;
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: 1.4286;
      overflow-wrap: break-word;
      pointer-events: auto;
    }

    :host(:not([popover])) {
      display: none;
    }

    :host([placement^='bottom']) {
      --_dy: calc(-1 * var(--_step));
    }

    :host([placement^='left']) {
      --_dx: var(--_step);
      --_dy: 0px;
    }

    :host([placement^='right']) {
      --_dx: calc(-1 * var(--_step));
      --_dy: 0px;
    }

    :host([open]) {
      animation: und-tooltip-in var(--und-motion-menu-enter, 165ms)
        var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @keyframes und-tooltip-in {
      from {
        opacity: 0;
        transform: translate(var(--_dx), var(--_dy)) scale(calc(1 - 0.05 * var(--_spatial)));
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host([open]) {
        --_spatial: 0;

        animation-duration: var(--und-motion-crossfade, 0ms);
      }
    }

    @media (forced-colors: active) {
      :host {
        border: 1px solid CanvasText;
      }
    }
  }
`;
