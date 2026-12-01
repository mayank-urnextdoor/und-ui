import { css } from 'lit';

/**
 * Shadow styles for `und-popover`. The host is the popover (`[popover]` in the
 * top layer). `@und-ui/css` (`.und-popover`) reads the same custom properties.
 *
 * Motion (research 02): enter at `motion.menu-enter`, scale 0.96 -> 1 plus
 * opacity, growing from the trigger side; exit at `motion.menu-exit`, opacity
 * only. Reduced motion keeps at most a cross-fade.
 */
export const popoverStyles = css`
  @layer und.components {
    :host {
      --_spatial: var(--und-motion-spatial, 1);
      --_scale: calc(1 - 0.04 * var(--_spatial));

      box-sizing: border-box;
      inset: auto;
      inline-size: max-content;
      max-inline-size: min(var(--und-popover-max-width, 20rem), calc(100vw - 1rem));
      max-block-size: calc(100dvh - 1rem);
      margin: 0;
      padding: var(--und-space-3, 0.75rem);
      overflow: auto;
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-popover-radius, var(--und-shape-popover, 0.5rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1b1d26);
      box-shadow: var(--und-shadow-2, 0 2px 4px #13151f0f, 0 4px 12px #13151f1a);
      font: inherit;
      line-height: var(--und-line-height-body, 1.5);
      opacity: 0;
      transform: none;
      transform-origin: top center;
      transition:
        opacity var(--und-motion-menu-exit, 90ms) linear,
        display var(--und-motion-menu-exit, 90ms) allow-discrete,
        overlay var(--und-motion-menu-exit, 90ms) allow-discrete;
    }

    :host(:not([popover])) {
      display: none;
    }

    :host(:popover-open) {
      opacity: 1;
      transition:
        opacity var(--und-motion-menu-enter, 230ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
        transform var(--und-motion-menu-enter, 230ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @starting-style {
      :host(:popover-open) {
        opacity: 0;
        transform: scale(var(--_scale));
      }
    }

    :host([placement^='top']) {
      transform-origin: bottom center;
    }

    :host([placement^='left']) {
      transform-origin: center right;
    }

    :host([placement^='right']) {
      transform-origin: center left;
    }

    :host(:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    @media (prefers-reduced-motion: reduce) {
      :host,
      :host(:popover-open) {
        --_spatial: 0;

        transition-duration: var(--und-motion-crossfade, 0ms);
      }
    }

    @media (forced-colors: active) {
      :host {
        border-color: CanvasText;
      }
    }
  }
`;
