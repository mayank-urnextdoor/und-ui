// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/textarea.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (textarea.css). */
export const textareaStyles = css`
  @layer und.components {
    .und-textarea {
      --_border: var(--und-border-control, #898c96);
      --_focus-border: var(--und-accent-solid, #4b4dd5);

      box-sizing: border-box;
      display: block;
      inline-size: 100%;
      min-block-size: var(--und-size-element-md, 2rem);
      max-block-size: var(--und-textarea-max-height, none);
      margin: 0;
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      border: var(--und-border-width, 1px) solid var(--_border);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: 1.4286;
      resize: vertical;
      transition-duration: var(--und-duration-fast, 175ms);
      transition-property: border-color, box-shadow;
      transition-timing-function: var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @media (hover: hover) {
      .und-textarea:hover:not(:focus, :disabled) {
        box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--_border) 30%, transparent);
      }
    }

    .und-textarea:focus {
      border-color: var(--_focus-border);
      box-shadow: inset 0 0 0 2px
        var(
          --und-field-focus-ring,
          color-mix(in srgb, var(--und-accent-solid, #4b4dd5) 20%, transparent)
        );
      outline: 2px solid transparent;
    }

    .und-textarea::placeholder {
      color: var(--und-fg-muted, #62646e);
      opacity: 1;
    }

    .und-textarea--error,
    .und-textarea[aria-invalid='true'] {
      --_border: var(--und-status-danger-border, #c0262c);
      --_focus-border: var(--_border);
    }

    .und-textarea--warning {
      --_border: var(--und-status-warning-border, #836700);
      --_focus-border: var(--_border);
    }

    .und-textarea--success {
      --_border: var(--und-status-success-border, #2f7d33);
      --_focus-border: var(--_border);
    }

    .und-textarea[readonly] {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-textarea:disabled {
      cursor: default;
      opacity: var(--und-disabled-opacity, 0.5);
    }

    .und-textarea--lg {
      padding-block: var(--und-space-2, 0.5rem);
    }

    .und-textarea--auto-resize {
      min-block-size: calc(
        var(--und-textarea-rows, 2) * 1lh + 0.5rem + 2 * var(--und-border-width, 1px)
      );
      field-sizing: content;
      overflow-y: auto;
    }

    .und-textarea--resize-none {
      resize: none;
    }

    .und-textarea--resize-both {
      resize: both;
    }

    .und-textarea--counter {
      padding-block-end: var(--und-space-7, 1.75rem);
    }

    /* The counter sits inside the box, bottom end, aligned with the text. */
    .und-textarea__counter {
      position: relative;
      z-index: 2;
      align-self: flex-end;

      /* Starts and ends inside the box, so the field ends at the box edge. */
      margin-block: calc(
          -1 *
            (
              var(--und-field-gap, var(--und-space-1, 0.25rem)) + var(--und-space-1, 0.25rem) +
                1.25rem + var(--und-border-width, 1px)
            )
        )
        calc(var(--und-space-1, 0.25rem) + var(--und-border-width, 1px));
      margin-inline-end: calc(var(--und-space-2, 0.5rem) + var(--und-border-width, 1px));
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-caption-size, 0.75rem);
      font-variant-numeric: tabular-nums;
      line-height: 1.25rem;
      pointer-events: none;
    }

    /*
   * Icons drawn inside the box (start icon; status icon or spinner at the end):
   * a row placed before the textarea that overlaps its first line.
   */
    .und-textarea__adornments {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      block-size: 1.25rem;
      margin-block-end: calc(
        -1 *
          (
            1.25rem + var(--und-field-gap, var(--und-space-1, 0.25rem)) +
              var(--und-space-2, 0.5rem) + var(--und-border-width, 1px)
          )
      );
      padding-block-start: calc(var(--und-space-2, 0.5rem) + var(--und-border-width, 1px));
      padding-inline: calc(var(--und-space-2, 0.5rem) + var(--und-border-width, 1px));
      color: var(--und-fg-muted, #62646e);
      pointer-events: none;
    }

    .und-textarea__adornments[hidden],
    .und-textarea__status-icon[hidden],
    .und-textarea__spinner[hidden] {
      display: none;
    }

    .und-textarea__start,
    .und-textarea__status-icon,
    .und-textarea__spinner {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
    }

    .und-textarea__start {
      --und-icon-size: 1rem;

      color: var(--und-icon-muted, #6a6a6a);
    }

    .und-textarea__start svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    .und-textarea__end {
      display: inline-flex;
      margin-inline-start: auto;
    }

    .und-textarea__status-icon svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
    }

    .und-textarea__status-icon[data-status='error'] {
      color: var(--und-status-danger-border, #c0262c);
    }

    .und-textarea__status-icon[data-status='warning'] {
      color: var(--und-status-warning-border, #836700);
    }

    .und-textarea__status-icon[data-status='success'] {
      color: var(--und-status-success-border, #2f7d33);
    }

    .und-textarea__spinner::before {
      content: '';
      box-sizing: border-box;
      inline-size: 0.875rem;
      block-size: 0.875rem;
      border: 2px solid var(--und-border-subtle, #d9dbe1);
      border-block-start-color: var(--und-fg-default, #23252c);
      border-radius: var(--und-radius-full, 9999px);
      animation: und-textarea-spin var(--und-motion-spinner, 0.8s) linear infinite;
    }

    .und-textarea--start {
      padding-inline-start: calc(var(--und-space-2, 0.5rem) + 1.5rem);
    }

    .und-textarea--end {
      padding-inline-end: calc(var(--und-space-2, 0.5rem) + 1.5rem);
    }

    @keyframes und-textarea-spin {
      to {
        transform: rotate(1turn);
      }
    }

    .und-textarea__counter[hidden] {
      display: none;
    }

    .und-textarea__counter--over {
      color: var(--und-status-danger-border, #c0262c);
    }

    @media (pointer: coarse) {
      .und-textarea {
        transition-duration: 0s;
        font-size: 1rem; /* 16px stops iOS focus zoom */
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-textarea {
        transition: none;
      }

      .und-textarea__spinner::before {
        animation-duration: 2.4s;
      }
    }

    @media (forced-colors: active) {
      .und-textarea {
        border-color: CanvasText;
      }

      .und-textarea:focus {
        border-color: Highlight;
        outline: 1px solid Highlight;
      }

      .und-textarea:disabled {
        border-color: GrayText;
        opacity: 1;
      }
    }
  }

  /* Before upgrade: reserve the label + three rows so nothing shifts. */
  @layer und.base {
    und-textarea:not(:defined) {
      display: block;
      min-block-size: calc(1.4286 * 0.875rem + 0.25rem + 4.5em + 0.5rem);
    }
  }
`;
