// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/textarea.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (textarea.css). */
export const textareaStyles = css`
  @layer und.components {
    .und-textarea {
      --_border: var(--und-border-control, #898c96);

      box-sizing: border-box;
      display: block;
      inline-size: 100%;
      min-block-size: var(--und-control-height-md, 2.5rem);
      max-block-size: var(--und-textarea-max-height, none);
      margin: 0;
      padding-block: 0.375rem;
      padding-inline: var(--und-control-padding-x, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--_border);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      font: inherit;
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
      resize: vertical;
      transition:
        border-color var(--und-motion-hover, 130ms) ease,
        box-shadow var(--und-motion-hover, 130ms) ease;
    }

    .und-textarea:hover {
      --_border: var(--und-border-control-hover, #7d808a);
    }

    .und-textarea:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-textarea::placeholder {
      color: var(--und-fg-muted, #62646e);
      opacity: 1;
    }

    .und-textarea[aria-invalid='true'] {
      --_border: var(--und-status-danger-fg, #b81e27);

      box-shadow: inset 0 0 0 1px var(--_border);
    }

    .und-textarea[readonly] {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-textarea:disabled {
      background: var(--und-bg-muted, #f1f2f6);
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-textarea--auto-resize {
      min-block-size: calc(
        var(--und-textarea-rows, 2) * 1lh + 0.75rem + 2 * var(--und-border-width, 1px)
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

    @media (prefers-reduced-motion: reduce) {
      .und-textarea {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-textarea {
        border-color: CanvasText;
      }

      .und-textarea:focus-visible {
        outline-color: Highlight;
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
      min-block-size: calc(1.4 * 0.875rem + 0.375rem + 4.5em + 0.75rem);
    }
  }
`;
