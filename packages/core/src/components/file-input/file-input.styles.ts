// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/file-input.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (file-input.css). */
export const fileInputStyles = css`
  @layer und.components {
    .und-file-input {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      padding: var(--und-file-input-padding, var(--und-space-5, 1.25rem));
      border: var(--und-border-width, 1px) dashed var(--und-border-control, #898c96);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      text-align: center;
      transition:
        border-color var(--und-motion-hover, 130ms) ease,
        background-color var(--und-motion-hover, 130ms) ease;
    }

    .und-file-input:hover {
      border-color: var(--und-border-control-hover, #7d808a);
    }

    .und-file-input--dragging {
      border-style: solid;
      border-color: var(--und-accent-solid, #504bf2);
      background: var(--und-accent-bg, #eff2fe);
    }

    .und-file-input:has(.und-file-input__input:focus-visible) {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-file-input:has(.und-file-input__input[aria-invalid='true']) {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .und-file-input:has(.und-file-input__input:disabled) {
      background: var(--und-bg-muted, #f1f2f6);
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-file-input__input {
      max-inline-size: 100%;
      color: inherit;
      font: inherit;
      font-size: var(--und-text-body-md-size, 1rem);
      cursor: pointer;
    }

    .und-file-input__input:focus-visible {
      outline: 2px solid transparent;
    }

    .und-file-input__input::file-selector-button {
      box-sizing: border-box;
      min-block-size: var(--und-control-height-md, 2.5rem);
      margin-inline-end: var(--und-control-gap, 0.5rem);
      padding-inline: var(--und-control-padding-x, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      font: inherit;
      font-weight: var(--und-font-weight-medium, 500);
      cursor: pointer;
    }

    .und-file-input__input:disabled,
    .und-file-input__input:disabled::file-selector-button {
      cursor: not-allowed;
    }

    .und-file-input__prompt {
      margin: 0;
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .und-file-input__list {
      display: flex;
      flex-direction: column;
      gap: var(--und-space-1, 0.25rem);
      margin: var(--und-space-2, 0.5rem) 0 0;
      padding: 0;
      list-style: none;
    }

    .und-file-input__list:empty {
      display: none;
    }

    .und-file-input__item {
      display: flex;
      gap: var(--und-gap-inline-sm, 0.5rem);
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      padding-inline: var(--und-space-3, 0.75rem) var(--und-space-1, 0.25rem);
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d6d8dd);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      font-size: var(--und-text-body-md-size, 1rem);
    }

    .und-file-input__name {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }

    .und-file-input__size {
      flex: none;
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-variant-numeric: tabular-nums;
    }

    .und-file-input__remove {
      flex: none;
      box-sizing: border-box;
      min-block-size: max(var(--und-target-min, 24px), 1lh);
      min-inline-size: var(--und-target-min, 24px);
      padding-inline: var(--und-space-2, 0.5rem);
      border: 0;
      border-radius: var(--und-shape-control, 0.375rem);
      background: transparent;
      color: var(--und-accent-fg, #3f3ac0);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-weight: var(--und-font-weight-medium, 500);
      cursor: pointer;
    }

    .und-file-input__remove:hover {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-file-input__remove:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: calc(-1 * var(--und-focus-width, 2px));
    }

    @media (pointer: coarse) {
      .und-file-input__remove {
        min-block-size: var(--und-target-min-coarse, 44px);
        min-inline-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-file-input {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-file-input,
      .und-file-input__item {
        border-color: CanvasText;
      }

      .und-file-input--dragging {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
      }

      .und-file-input:has(.und-file-input__input:focus-visible) {
        outline-color: Highlight;
      }

      .und-file-input:has(.und-file-input__input:disabled) {
        border-color: GrayText;
        opacity: 1;
      }

      .und-file-input__remove {
        color: LinkText;
      }
    }
  }

  /* Before upgrade: reserve the label + zone height so nothing shifts. */
  @layer und.base {
    und-file-input:not(:defined) {
      display: block;
      min-block-size: calc(1.4 * 0.875rem + 0.375rem + 6rem);
    }
  }
`;
