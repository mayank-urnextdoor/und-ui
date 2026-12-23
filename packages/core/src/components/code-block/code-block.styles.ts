/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-code-block`. `@und-ui/css` (`.und-code-block`) reads
 * the same custom properties; a parity test keeps the two lists in sync.
 *
 * Syntax highlighting is not built in. The `--und-code-token-*` properties and
 * the `.tok-*` classes are the hook: a later highlighter (or your own
 * subclass) renders token spans (DOM, never an HTML string) and only has to
 * add the class; the colors already follow the theme.
 */
export const codeBlockStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .block {
      --_pad-block: var(--und-space-3, 0.75rem);
      --_pad-inline: var(--und-space-4, 1rem);
      --_font-size: var(--und-code-block-font-size, var(--und-text-body-sm-size, 0.875rem));
      --_lh: var(--und-code-block-line-height, 1.4286);
      --_bg: var(--und-code-block-bg, var(--und-syntax-background, var(--und-bg-card, #fff)));

      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: var(--und-border-width-thin, 1px) solid
        var(--und-code-block-border, var(--und-border-subtle, #05365919));
      border-radius: var(--und-code-block-radius, var(--und-radius-element, 10px));
      background-color: var(--_bg);
      color: var(--und-code-block-fg, var(--und-syntax-variable, var(--und-fg-default, #111)));
    }

    :host([size='sm']) .block {
      --_font-size: var(--und-code-block-font-size, var(--und-text-caption-size, 0.75rem));
      --_lh: var(--und-code-block-line-height, 1.6667);
    }

    :host([container='section']) .block {
      border-width: 0;
      border-radius: 0;
      --_bg: transparent;
    }

    /* Copy and wrap with no header sit in their own column beside the code. */
    .block.corner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-rows: minmax(0, 1fr);
    }

    .toolbar {
      display: flex;

      background-color: var(--_bg);
      gap: 0;
      align-items: center;
      justify-content: space-between;
      padding-block: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-4, 1rem);
    }

    .toolbar[hidden] {
      display: none;
    }

    /* With line numbers the header is divided from the code (the gutter runs
       up to the line); without them it has no divider and the code rises into it. */
    .titled .toolbar {
      border-block-end: 0;
    }

    .titled.numbered .toolbar {
      border-block-end: var(--und-border-width-thin, 1px) solid
        var(--und-code-block-border, var(--und-border-subtle, #05365919));
    }

    .titled:not(.numbered) .code {
      padding-block-start: max(0px, calc(var(--_pad-block) - var(--und-space-2, 0.5rem)));
    }

    .corner .toolbar {
      grid-row: 1;
      grid-column: 2;
      align-self: start;
      block-size: calc(2 * var(--_pad-block) + var(--_font-size) * var(--_lh));
      margin-inline: var(--und-space-2, 0.5rem);
      padding: 0;
    }

    .language {
      min-inline-size: 0;
      margin: 0;
      color: var(--und-syntax-comment, var(--und-fg-muted, #525252));
      font-family: var(--und-typeface-code, 'SF Mono', Monaco, Consolas, monospace);
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: 1.6667;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }

    .language:empty {
      display: none;
    }

    .actions {
      display: flex;
      flex-shrink: 0;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
      margin-inline-start: auto;
    }

    .action {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--und-code-block-button-size, 28px);
      block-size: var(--und-code-block-button-size, 28px);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-lg, 8px);
      background: transparent;
      color: var(--und-code-block-fg, var(--und-syntax-variable, var(--und-fg-default, #0a1317)));
      font: inherit;
      cursor: pointer;
      transition: background-color var(--und-duration-fast, 175ms)
        var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @media (hover: hover) {
      .action:hover {
        background-color: color-mix(in srgb, var(--und-fg-default, #0a1317) 5%, transparent);
      }
    }

    .action:active,
    .action[aria-pressed='true'] {
      background-color: color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent);
    }

    .action[aria-pressed='true'] {
      color: var(--und-fg-default, #0a1317);
    }

    .action:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
      outline-offset: var(--und-focus-offset, 3px);
    }

    .action svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    .sr {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .pre {
      min-block-size: 0;
      max-block-size: var(--und-code-block-max-height, none);
      margin: 0;
      padding: 0;
      overflow: auto;
      font-family: var(--und-typeface-code, 'SF Mono', Monaco, Consolas, monospace);
      font-size: var(--_font-size);
      line-height: var(--_lh);
      tab-size: 2;
      white-space: pre;
    }

    .corner .pre {
      grid-row: 1;
      grid-column: 1;
    }

    .pre:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
      outline-offset: calc(var(--und-focus-width, 2px) * -1);
    }

    :host([wrap]) .pre {
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }

    .code {
      box-sizing: border-box;
      display: block;
      min-inline-size: max-content;
      padding-block: var(--_pad-block);
      padding-inline: var(--_pad-inline);
      font: inherit;
    }

    :host([wrap]) .code {
      min-inline-size: 0;
    }

    .numbered .code {
      position: relative;
    }

    .numbered .code::after {
      position: absolute;
      inset-block: 0;
      inset-inline-start: calc(
        var(--_pad-inline) + var(--_gutter, 3ch) + var(--und-space-3, 0.75rem)
      );
      border-inline-start: var(--und-border-width-thin, 1px) solid
        var(--und-code-block-border, var(--und-border-subtle, #05365919));
      content: '';
      pointer-events: none;
    }

    .line {
      display: block;
      min-block-size: 1lh;
    }

    .numbered .line {
      display: grid;
      grid-template-columns: var(--_gutter, 3ch) minmax(0, 1fr);
      column-gap: calc(
        var(--und-space-3, 0.75rem) + var(--und-border-width-thin, 1px) + var(--und-space-4, 1rem)
      );
    }

    .ln {
      align-self: start;
      color: var(--und-syntax-comment, var(--und-fg-muted, #525252));
      text-align: end;
      user-select: none;
    }

    .line.highlighted,
    .line.added,
    .line.removed,
    .line.diff-header {
      margin-inline: calc(var(--_pad-inline) * -1);
      padding-inline: var(--_pad-inline);
    }

    .line.highlighted {
      background-color: var(--und-code-block-highlight-bg, var(--und-bg-hover, #0000000d));
    }

    .line.added {
      background-color: var(
        --und-code-block-added-bg,
        color-mix(in srgb, var(--und-status-success-solid, #0d8626) 12%, transparent)
      );
    }

    .line.removed {
      background-color: var(
        --und-code-block-removed-bg,
        color-mix(in srgb, var(--und-status-danger-solid, #d31130) 12%, transparent)
      );
    }

    .line.diff-header {
      background-color: var(--und-bg-muted, #0536590c);
      color: var(--und-fg-muted, #445564);
    }

    .line.added .ln {
      color: var(--und-status-success-fg, #09441f);
    }

    .line.removed .ln {
      color: var(--und-status-danger-fg, #7b0210);
    }

    .tok-keyword {
      color: var(--und-code-token-keyword, var(--und-syntax-keyword, #0064e0));
    }

    .tok-string {
      color: var(--und-code-token-string, var(--und-syntax-string, #09441f));
    }

    .tok-number {
      color: var(--und-code-token-number, var(--und-syntax-number, #6b2203));
    }

    .tok-constant {
      color: var(--und-code-token-number, var(--und-syntax-constant, #733100));
    }

    .tok-comment {
      color: var(--und-code-token-comment, var(--und-syntax-comment, #445564));
    }

    .tok-punctuation {
      color: var(--und-syntax-punctuation, #525252);
    }

    .tok-variable {
      color: var(--und-syntax-variable, inherit);
    }

    .tok-function {
      color: var(--und-code-token-function, var(--und-syntax-function, #042f97));
    }

    .tok-type {
      color: var(--und-code-token-type, var(--und-syntax-type, #3e0697));
    }

    .tok-tag {
      color: var(--und-code-token-tag, var(--und-syntax-tag, #7b0210));
    }

    .tok-attribute {
      color: var(--und-code-token-attribute, var(--und-syntax-attribute, #083943));
    }

    .tok-property {
      color: var(--und-code-token-property, var(--und-syntax-property, #014975));
    }

    .tok-operator {
      color: var(--und-code-token-property, var(--und-syntax-operator, #525252));
    }

    @media (pointer: coarse) {
      .action {
        min-inline-size: var(--und-target-min-coarse, 44px);
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .action {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .block {
        border-color: CanvasText;
      }

      .action {
        border: 1px solid ButtonText;
        color: ButtonText;
      }

      .action[aria-pressed='true'] {
        background-color: Highlight;
        color: HighlightText;
      }

      .line.highlighted,
      .line.added,
      .line.removed {
        background-color: Highlight;
        color: HighlightText;
      }

      .action:focus-visible,
      .pre:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
