// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/segmented-control.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (segmented-control.css). */
export const segmentedControlStyles = css`
  @layer und.components {
    .und-segmented-control {
      --_radius: var(--und-segmented-control-radius, var(--und-shape-control, 0.375rem));
      --_inset: var(--und-segmented-control-inset, 0.1875rem);

      position: relative;
      box-sizing: border-box;
      display: inline-flex;
      max-inline-size: 100%;
      padding: var(--_inset);
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d6d8dd);
      border-radius: var(--_radius);
      background: var(--und-bg-muted, #f1f2f6);
      color: var(--und-fg-default, #23252c);
    }

    .und-segmented-item {
      position: relative;
      display: flex;
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .und-segmented-item__control {
      position: absolute;
      inset: 0;
      display: block;
    }

    /* The native radio covers its segment, so the click and touch target are the whole segment. */
    .und-segmented-item__input {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      margin: 0;
      opacity: 0;
      cursor: pointer;
      appearance: none;
    }

    .und-segmented-item__label {
      box-sizing: border-box;
      display: inline-flex;
      flex: 1 1 auto;
      align-items: center;
      justify-content: center;
      min-block-size: calc(
        var(--und-segmented-control-height, var(--und-control-height-md, 2.5rem)) - 2 *
          var(--_inset)
      );
      padding-inline: var(--und-segmented-control-padding-inline, 0.875rem);
      border-radius: calc(var(--_radius) - var(--_inset) / 2);
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-body-md-size, 1rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: var(--und-text-body-md-lh, 1.5);
      text-align: center;
      pointer-events: none;
      transition:
        color var(--und-motion-hover, 130ms) ease,
        background-color var(--und-motion-hover, 130ms) ease;
    }

    .und-segmented-item:hover .und-segmented-item__label {
      color: var(--und-fg-default, #23252c);
    }

    .und-segmented-item:has(.und-segmented-item__input:checked) .und-segmented-item__label {
      background: var(--und-bg-surface, #fff);
      box-shadow: var(--und-shadow-1, 0 1px 2px rgb(19 21 31 / 12%));
      color: var(--und-fg-default, #23252c);
    }

    .und-segmented-item:has(.und-segmented-item__input:focus-visible) .und-segmented-item__label {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    [data-und-indicator]
      .und-segmented-item:has(.und-segmented-item__input:checked)
      .und-segmented-item__label {
      background: transparent;
      box-shadow: none;
    }

    .und-segmented-item:has(.und-segmented-item__input:disabled) {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-segmented-item:has(.und-segmented-item__input:disabled) .und-segmented-item__input {
      cursor: not-allowed;
    }

    .und-segmented-item .und-field__description {
      display: none;
    }

    @media (pointer: coarse) {
      .und-segmented-item__label {
        min-block-size: max(var(--und-target-min-coarse, 44px), 1lh);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-segmented-item__label {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-segmented-control {
        border-color: CanvasText;
      }

      .und-segmented-item:has(.und-segmented-item__input:checked) .und-segmented-item__label {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
        outline-offset: calc(-1 * var(--und-border-width-thick, 2px));
        background: Canvas;
        box-shadow: none;
        color: CanvasText;
        forced-color-adjust: none;
      }

      .und-segmented-item:has(.und-segmented-item__input:focus-visible) .und-segmented-item__label {
        outline-offset: var(--und-focus-offset, 2px);
      }

      .und-segmented-item:has(.und-segmented-item__input:disabled) {
        opacity: 1;
        color: GrayText;
      }
    }
  }

  /* Before upgrade: reserve the control height so nothing shifts. */
  @layer und.base {
    und-segmented-control:not(:defined) {
      display: block;
      min-block-size: var(--und-control-height-md, 2.5rem);
    }
  }
`;
