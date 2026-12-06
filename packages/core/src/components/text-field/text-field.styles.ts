// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/text-field.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (text-field.css). */
export const textFieldStyles = css`
  @layer und.components {
    .und-text-field {
      --_border: var(--und-border-control, #898c96);
      --_ring: color-mix(in srgb, var(--_border) 30%, transparent);
      --_focus-border: var(--und-accent-solid, #4b4dd5);
      --_focus-ring: var(
        --und-field-focus-ring,
        color-mix(in srgb, var(--und-accent-solid, #4b4dd5) 20%, transparent)
      );
      --_height: var(--und-text-field-height, var(--und-size-element-md, 2rem));

      position: relative;
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-block-size: var(--_height);
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      border: var(--und-border-width, 1px) solid var(--_border);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      cursor: text;
      transition-duration: var(--und-duration-fast, 175ms);
      transition-property: border-color, box-shadow;
      transition-timing-function: var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @media (hover: hover) {
      .und-text-field:hover:not(:focus-within, :has(.und-text-field__input:disabled)) {
        box-shadow: inset 0 0 0 2px var(--_ring);
      }
    }

    .und-text-field:focus-within {
      border-color: var(--_focus-border);
      box-shadow: inset 0 0 0 2px var(--_focus-ring);
      outline: 2px solid transparent;
    }

    .und-text-field--error,
    .und-text-field:has(.und-text-field__input[aria-invalid='true']) {
      --_border: var(--und-status-danger-fg, #b81e27);
      --_focus-border: var(--_border);
    }

    .und-text-field--warning {
      --_border: var(--und-status-warning-fg, #a35200);
      --_focus-border: var(--_border);
    }

    .und-text-field--success {
      --_border: var(--und-status-success-fg, #18794e);
      --_focus-border: var(--_border);
    }

    .und-text-field:has(.und-text-field__input[readonly]) {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-text-field:has(.und-text-field__input:disabled) {
      cursor: default;
      opacity: var(--und-disabled-opacity, 0.5);
    }

    .und-text-field__input {
      box-sizing: border-box;
      flex: 1 1 auto;
      min-inline-size: 0;
      inline-size: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: var(--und-text-field-font-size, var(--und-text-body-sm-size, 0.875rem));
      line-height: var(--und-text-body-md-lh, 1.5);
      text-overflow: ellipsis;
    }

    .und-text-field__input:focus-visible {
      outline: 2px solid transparent;
    }

    .und-text-field__input::placeholder {
      color: var(--und-fg-muted, #62646e);
      opacity: 1;
    }

    .und-text-field__input:disabled {
      cursor: default;
    }

    .und-text-field__input::-webkit-search-cancel-button {
      appearance: none;
    }

    .und-text-field__adornment,
    .und-text-field__status-icon,
    .und-text-field__spinner {
      display: inline-flex;
      flex: none;
      align-items: center;
      color: var(--und-fg-muted, #62646e);
    }

    .und-text-field__adornment svg,
    .und-text-field__status-icon svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    .und-text-field__status-icon[hidden],
    .und-text-field__spinner[hidden],
    .und-text-field__clear[hidden] {
      display: none;
    }

    .und-text-field__status-icon {
      color: var(--_border);
    }

    .und-text-field__spinner::before {
      content: '';
      box-sizing: border-box;
      inline-size: 1rem;
      block-size: 1rem;
      border: 2px solid var(--und-border-subtle, #d9dbe1);
      border-block-start-color: var(--und-fg-default, #23252c);
      border-radius: var(--und-radius-full, 9999px);
      animation: und-text-field-spin var(--und-motion-spinner, 0.8s) linear infinite;
    }

    .und-text-field__clear {
      position: relative;
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: 1.25rem;
      block-size: 1.25rem;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-sm, 0.25rem);
      background: transparent;
      color: var(--und-fg-muted, #62646e);
      cursor: pointer;
    }

    .und-text-field__clear:hover {
      background: var(--und-bg-muted-hover, #e8e9ee);
      color: var(--und-fg-default, #23252c);
    }

    .und-text-field__clear:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: 1px;
    }

    .und-text-field__clear svg {
      inline-size: 0.875rem;
      block-size: 0.875rem;
    }

    /* A clear button is a real target: grow its hit area without growing the row. */
    .und-text-field__clear::after {
      content: '';
      position: absolute;
      inset: -2px;
    }

    .und-text-field--sm {
      --_height: var(--und-text-field-height-sm, var(--und-size-element-sm, 1.75rem));
    }

    .und-text-field--sm .und-text-field__input {
      font-size: 0.8125rem;
    }

    .und-text-field--lg {
      --_height: var(--und-text-field-height-lg, var(--und-size-element-lg, 2.25rem));
    }

    .und-text-field--lg .und-text-field__input {
      font-size: var(--und-text-body-md-size, 1rem);
    }

    @keyframes und-text-field-spin {
      to {
        transform: rotate(1turn);
      }
    }

    @media (pointer: coarse) {
      .und-text-field {
        min-block-size: max(var(--_height), var(--und-target-min-coarse, 44px));
        transition-duration: 0s;
      }

      /* 16px stops iOS focus zoom */
      .und-text-field .und-text-field__input {
        font-size: 1rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-text-field {
        transition: none;
      }

      .und-text-field__spinner::before {
        animation-duration: 2.4s;
      }
    }

    @media (forced-colors: active) {
      .und-text-field {
        border-color: CanvasText;
      }

      .und-text-field:focus-within {
        border-color: Highlight;
        outline: 1px solid Highlight;
      }

      .und-text-field:has(.und-text-field__input:disabled) {
        border-color: GrayText;
        opacity: 1;
      }
    }
  }

  /* Before upgrade: reserve the label + box height so nothing shifts. */
  @layer und.base {
    und-text-field:not(:defined) {
      display: block;
      min-block-size: calc(1.4286 * 0.875rem + 0.25rem + 2.5rem);
    }
  }
`;
