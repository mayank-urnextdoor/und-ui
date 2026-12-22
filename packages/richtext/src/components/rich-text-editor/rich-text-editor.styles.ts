/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-rich-text-editor`: the bordered frame, the toolbar
 * (32px buttons in groups split by hairlines) and the link form. The frame
 * shows the focus ring when the editing area inside it has focus.
 */
export const editorStyles = css`
  @layer und.components {
    :host {
      display: block;
      color: var(--und-fg-default, #23252c);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: 1.4286;
    }

    :host([hidden]) {
      display: none;
    }

    .head {
      margin-block-end: var(--und-space-1, 0.25rem);
    }

    .head[hidden] {
      display: none;
    }

    .frame {
      --_border: var(--und-border-default, #d4d4d4);

      display: flex;
      flex-direction: column;
      border: var(--und-border-width, 1px) solid var(--_border);
      border-radius: var(--und-radius-element, 0.625rem);
      background: var(--und-bg-surface, #fff);
      transition: border-color var(--und-motion-hover, 130ms) ease;
    }

    .frame:hover {
      --_border: var(--und-border-control-hover, #7d808a);
    }

    .frame:focus-within {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    :host([disabled]) .frame,
    :host([readonly]) .frame {
      background: var(--und-bg-muted, #f1f2f6);
    }

    :host([disabled]) {
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--und-space-1, 0.25rem);
      padding: var(--und-space-1, 0.25rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #dcdee5);
    }

    .sep {
      inline-size: var(--und-border-width, 1px);
      block-size: 1.75rem;
      background: var(--und-border-subtle, #dcdee5);
    }

    .tool {
      display: inline-grid;
      place-items: center;
      inline-size: 1.75rem;
      block-size: 1.75rem;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-element, 0.625rem);
      background: transparent;
      color: var(--und-fg-default, #23252c);
      cursor: pointer;
      transition:
        background-color var(--und-motion-hover, 130ms) ease,
        color var(--und-motion-hover, 130ms) ease;
    }

    .tool svg {
      inline-size: var(--und-size-icon-sm, 1rem);
      block-size: var(--und-size-icon-sm, 1rem);
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .tool:hover:not(:disabled) {
      background: var(--und-bg-muted-hover, #e6e8ee);
      color: var(--und-fg-default, #23252c);
    }

    .tool[data-on] {
      background: var(--und-bg-muted-active, #dcdee5);
      color: var(--und-fg-default, #23252c);
    }

    .tool:focus-visible,
    .text-button:focus-visible,
    .link-input:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: calc(-1 * var(--und-focus-width, 2px));
    }

    .tool:disabled {
      cursor: not-allowed;
    }

    .tool[aria-disabled='true'] {
      color: var(--und-fg-disabled, #a5a5a5);
      cursor: default;
    }

    /* The block-type picker: a native select drawn like a toolbar button. */
    .block-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .tool.block {
      display: inline-flex;
      inline-size: auto;
      padding-inline: 2rem 2.25rem;
      field-sizing: content;
      font: inherit;
      font-weight: var(--und-font-weight-medium, 500);
      appearance: none;
    }

    .block-wrap svg {
      position: absolute;
      inline-size: var(--und-size-icon-sm, 1rem);
      block-size: var(--und-size-icon-sm, 1rem);
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      pointer-events: none;
    }

    .block-wrap .pilcrow {
      inset-inline-start: 0.75rem;
      inline-size: 0.75rem;
      block-size: 0.75rem;
    }

    .block-wrap .caret {
      inset-inline-end: 0.75rem;
    }

    .link-form {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--und-space-2, 0.5rem);
      padding: var(--und-space-2, 0.5rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #dcdee5);
    }

    .link-input {
      flex: 1 1 12rem;
      min-inline-size: 0;
      block-size: 2rem;
      padding-inline: var(--und-space-2, 0.5rem);
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-radius: var(--und-radius-sm, 0.25rem);
      background: var(--und-bg-surface, #fff);
      color: inherit;
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .link-input[aria-invalid='true'] {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .text-button {
      block-size: 2rem;
      padding-inline: var(--und-space-3, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--und-border-default, #c4c7d0);
      border-radius: var(--und-radius-sm, 0.25rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      cursor: pointer;
    }

    .text-button.primary {
      border-color: transparent;
      background: var(--und-accent-solid, #4b4dd5);
      color: var(--und-fg-on-accent, #fff);
    }

    .link-error {
      flex-basis: 100%;
      margin: 0;
      color: var(--und-status-danger-fg, #b81e27);
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    @media (prefers-reduced-motion: reduce) {
      .frame,
      .tool {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .frame {
        border-color: CanvasText;
      }

      .tool[data-on] {
        outline: 1px solid Highlight;
        color: Highlight;
      }

      .tool:disabled {
        color: GrayText;
      }
    }
  }
`;

/**
 * Light-DOM styles for the label and the editable content (adopted once per
 * tree). Under `@layer und.components` with `und-` classes, so page styles win.
 */
export const contentStyles = css`
  @layer und.components {
    .und-rte__label {
      display: block;
      color: var(--und-fg-muted, #474747);
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: 1.25rem;
    }

    .und-rte__description {
      display: block;
      color: var(--und-fg-muted, #474747);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: 1.25rem;
    }

    .und-rte__label:not([hidden]) ~ .und-rte__description,
    .und-rte__label:not([hidden]) {
      margin-block-end: 0;
    }

    .und-rte__label[hidden],
    .und-rte__description[hidden] {
      display: none;
    }

    .und-rte__content {
      box-sizing: content-box;
      min-block-size: var(--und-rich-text-min-height, 8rem);
      max-block-size: var(--und-rich-text-max-height, none);
      overflow-y: auto;
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      outline: none;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }

    .und-rte__content > :first-child {
      margin-block-start: 0;
    }

    .und-rte__content > :last-child {
      margin-block-end: 0;
    }

    .und-rte__content :where(p, ul, ol, blockquote, pre) {
      margin-block: 0 var(--und-space-2, 0.5rem);
    }

    .und-rte__content :where(h2) {
      margin-block: var(--und-space-3, 0.75rem) var(--und-space-2, 0.5rem);
      font-size: var(--und-text-heading-md-size, 1.25rem);
      font-weight: var(--und-text-heading-md-weight, 600);
      line-height: var(--und-text-heading-md-lh, 1.4);
    }

    .und-rte__content :where(h3) {
      margin-block: var(--und-space-3, 0.75rem) var(--und-space-2, 0.5rem);
      font-size: var(--und-text-heading-sm-size, 1.125rem);
      font-weight: var(--und-text-heading-sm-weight, 600);
      line-height: var(--und-text-heading-sm-lh, 1.4);
    }

    .und-rte__content :where(ul, ol) {
      padding-inline-start: var(--und-space-6, 1.5rem);
    }

    .und-rte__content :where(li > p) {
      margin: 0;
    }

    .und-rte__content :where(blockquote) {
      margin-inline: 0;
      padding-inline-start: var(--und-space-3, 0.75rem);
      border-inline-start: var(--und-border-width-thick, 3px) solid
        var(--und-border-default, #c4c7d0);
      color: var(--und-fg-muted, #62646e);
    }

    .und-rte__content :where(code) {
      padding-inline: var(--und-space-1, 0.25rem);
      border-radius: var(--und-radius-xs, 0.125rem);
      background: var(--und-code-bg, var(--und-bg-muted, #f1f2f6));
      font-family: var(--und-typeface-code, ui-monospace, monospace);
      font-size: 0.9em;
    }

    .und-rte__content :where(pre) {
      padding: var(--und-space-3, 0.75rem);
      border-radius: var(--und-radius-sm, 0.25rem);
      background: var(--und-code-bg, var(--und-bg-muted, #f1f2f6));
      font-family: var(--und-typeface-code, ui-monospace, monospace);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      overflow-x: auto;
      white-space: pre;
    }

    .und-rte__content :where(a) {
      color: var(--und-link-default, #4b4dd5);
      text-decoration: underline;
    }

    .und-rte__content[data-empty]::before {
      content: attr(data-placeholder);
      position: absolute;
      color: var(--und-fg-muted, #62646e);
      pointer-events: none;
    }

    .und-rte__content[data-empty] {
      position: relative;
    }

    .und-rte__content[aria-disabled='true'] {
      cursor: not-allowed;
    }
  }
`;
