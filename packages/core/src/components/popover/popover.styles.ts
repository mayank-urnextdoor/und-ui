/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-popover` (also the base of `und-hover-card`). The
 * host is the popover (`[popover]` in the top layer). `@und-ui/css`
 * (`.und-popover`) reads the same custom properties.
 *
 * Surface: popover background, container radius, low elevation and no border
 * (forced colors draw a 1px edge). Motion: enter at `motion.menu-enter` on the
 * entrance easing, sliding one small step from the trigger side while scaling
 * 0.95 -> 1; exit is a fade on the exit easing. Reduced motion keeps at most
 * a cross-fade.
 */
export const popoverStyles = css`
  @layer und.components {
    :host {
      --_spatial: var(--und-motion-spatial, 1);
      --_scale: calc(1 - 0.05 * var(--_spatial));
      --_step: calc(var(--und-space-1, 0.25rem) * var(--_spatial));
      --_dx: 0px;
      --_dy: calc(-1 * var(--_step));

      box-sizing: border-box;
      inset: auto;
      inline-size: var(--und-popover-width, max-content);
      max-inline-size: min(var(--und-popover-max-width, 20rem), calc(100vw - 1rem));
      max-block-size: calc(100dvh - 1rem);
      margin: 0;
      padding: var(--und-space-3, 0.75rem);
      overflow: auto;
      border: var(--und-popover-border-width, 0) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-popover-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1b1d26);
      box-shadow: var(--und-shadow-1, 0 1px 1px #0000001a, 0 2px 8px #0000001a);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: 1.4286;
      opacity: 0;
      transform: none;
      transform-origin: top center;
      transition:
        opacity var(--und-duration-fast, 175ms)
          var(--und-motion-ease-exit, cubic-bezier(0.3, 0, 0.6, 0.6)),
        display var(--und-duration-fast, 175ms) allow-discrete,
        overlay var(--und-duration-fast, 175ms) allow-discrete;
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
        transform: translate(var(--_dx), var(--_dy)) scale(var(--_scale));
      }
    }

    :host([placement^='top']) {
      --_dy: var(--_step);

      transform-origin: bottom center;
    }

    :host([placement^='left']) {
      --_dx: var(--_step);
      --_dy: 0px;

      transform-origin: center right;
    }

    :host([placement^='right']) {
      --_dx: calc(-1 * var(--_step));
      --_dy: 0px;

      transform-origin: center left;
    }

    :host([padding='0']) {
      padding: var(--und-space-0, 0);
    }

    :host([padding='1']) {
      padding: var(--und-space-1, 0.25rem);
    }

    :host([padding='2']) {
      padding: var(--und-space-2, 0.5rem);
    }

    :host([padding='4']) {
      padding: var(--und-space-4, 1rem);
    }

    :host([padding='5']) {
      padding: var(--und-space-5, 1.25rem);
    }

    :host([padding='6']) {
      padding: var(--und-space-6, 1.5rem);
    }

    :host([padding='8']) {
      padding: var(--und-space-8, 2rem);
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
        border: 1px solid CanvasText;
      }
    }
  }
`;
