import { css } from 'lit';

/**
 * Shadow styles for `und-tooltip`. The host is the bubble (a manual popover in
 * the top layer). `@und-ui/css` (`.und-tooltip`) reads the same custom
 * properties. Motion (research 02): fade in at `motion.tooltip-enter`, exit
 * instantly (`motion.tooltip-exit`).
 */
export const tooltipStyles = css`
  @layer und.components {
    :host {
      box-sizing: border-box;
      inset: auto;
      inline-size: max-content;
      max-inline-size: min(var(--und-tooltip-max-width, 16rem), calc(100vw - 1rem));
      margin: 0;
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      overflow: visible;
      border: 0;
      border-radius: var(--und-tooltip-radius, var(--und-radius-sm, 0.25rem));
      background: var(--und-bg-inverse, #1b1d26);
      color: var(--und-fg-inverse, #f8f9fe);
      box-shadow: var(--und-shadow-2, 0 2px 4px #13151f0f, 0 4px 12px #13151f1a);
      font: inherit;
      font-size: 0.875rem;
      line-height: 1.4;
      overflow-wrap: break-word;
      pointer-events: auto;
      opacity: 0;
      transition:
        opacity var(--und-motion-tooltip-exit, 0ms) linear,
        display var(--und-motion-tooltip-exit, 0ms) allow-discrete,
        overlay var(--und-motion-tooltip-exit, 0ms) allow-discrete;
    }

    :host(:not([popover])) {
      display: none;
    }

    :host(:popover-open) {
      opacity: 1;
      transition: opacity var(--und-motion-tooltip-enter, 175ms) linear;
    }

    @starting-style {
      :host(:popover-open) {
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host,
      :host(:popover-open) {
        transition-duration: var(--und-motion-crossfade, 0ms);
      }
    }

    @media (forced-colors: active) {
      :host {
        border: 1px solid CanvasText;
      }
    }
  }
`;
