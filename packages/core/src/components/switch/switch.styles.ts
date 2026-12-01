// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/switch.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (switch.css). */
export const switchStyles = css`
  @layer und.components {
    .und-switch {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 0.125rem var(--und-control-gap, 0.5rem);
      align-items: start;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    .und-switch > :not(.und-switch__control) {
      grid-column: 2;
    }

    .und-switch__control {
      --_track-w: var(--und-switch-width, 2.25rem);
      --_track-h: var(--und-switch-height, 1.25rem);
      --_inset: 0.1875rem;
      --_thumb: calc(var(--_track-h) - 2 * var(--_inset));

      position: relative;
      display: inline-grid;
      align-items: center;
      min-block-size: max(1lh, var(--und-target-min, 24px));
    }

    .und-switch__input {
      box-sizing: border-box;
      inline-size: var(--_track-w);
      block-size: var(--_track-h);
      margin: 0;
      border: var(--und-border-width-thick, 2px) solid var(--und-border-control, #898c96);
      border-radius: 999px;
      background: var(--und-border-control, #898c96);
      cursor: pointer;
      appearance: none;
      transition:
        background-color var(--und-motion-hover, 130ms) ease,
        border-color var(--und-motion-hover, 130ms) ease;
    }

    .und-switch__input:hover {
      border-color: var(--und-border-control-hover, #7d808a);
      background: var(--und-border-control-hover, #7d808a);
    }

    .und-switch__input:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-switch__input:checked {
      border-color: var(--und-accent-solid, #504bf2);
      background: var(--und-accent-solid, #504bf2);
    }

    .und-switch__input:checked:hover {
      border-color: var(--und-accent-solid-hover, #473de4);
      background: var(--und-accent-solid-hover, #473de4);
    }

    .und-switch__input[aria-invalid='true'] {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .und-switch__thumb {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: var(--_inset);
      box-sizing: border-box;
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      border-radius: 50%;
      background: var(--und-bg-surface, #fff);
      pointer-events: none;
      translate: 0 -50%;
      transition: inset-inline-start var(--und-motion-press, 80ms) ease;
    }

    .und-switch__input:checked + .und-switch__thumb {
      inset-inline-start: calc(var(--_track-w) - var(--_thumb) - var(--_inset));
    }

    .und-switch__label {
      cursor: pointer;
      overflow-wrap: anywhere;
    }

    .und-switch:has(.und-switch__input:disabled) {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-switch:has(.und-switch__input:disabled) .und-switch__input,
    .und-switch:has(.und-switch__input:disabled) .und-switch__label {
      cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
      .und-switch__input,
      .und-switch__thumb {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-switch__input,
      .und-switch__thumb {
        forced-color-adjust: none;
      }

      .und-switch__input,
      .und-switch__input:hover {
        border-color: CanvasText;
        background: Canvas;
      }

      .und-switch__input:focus-visible {
        outline-color: Highlight;
      }

      .und-switch__input:disabled {
        border-color: GrayText;
      }

      .und-switch__input:checked,
      .und-switch__input:checked:hover {
        border-color: Highlight;
        background: Highlight;
      }

      .und-switch__thumb {
        border: 1px solid CanvasText;
        background: CanvasText;
      }

      .und-switch__input:checked + .und-switch__thumb {
        border-color: HighlightText;
        background: HighlightText;
      }

      .und-switch:has(.und-switch__input:disabled) {
        opacity: 1;
      }
    }
  }

  @layer und.components {
    /* Coarse pointers: the row and the hit area of the input reach the touch
     target size. The input's own ::before is part of the input for hit testing. */
    @media (pointer: coarse) {
      .und-switch__control {
        min-block-size: max(1lh, var(--und-target-min-coarse, 44px));
        min-inline-size: var(--und-target-min-coarse, 44px);
      }

      .und-switch__input {
        position: relative;
      }

      .und-switch__input::before {
        content: '';
        position: absolute;
        inset: calc((100% - var(--und-target-min-coarse, 44px)) / 2);
      }
    }
  }

  /* Before upgrade: one row, the height of the upgraded control. */
  @layer und.base {
    und-switch:not(:defined) {
      display: block;
      min-block-size: 1.5rem;
      padding-inline-start: calc(2.25rem + 0.5rem);
    }
  }
`;
