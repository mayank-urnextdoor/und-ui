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
      box-sizing: border-box;
      overflow: hidden;
      border: var(--und-border-width-thin, 1px) solid
        var(--und-code-block-border, var(--und-border-subtle, #d6d8dd));
      border-radius: var(--und-code-block-radius, var(--und-radius-md, 0.5rem));
      background-color: var(--und-code-block-bg, var(--und-bg-subtle, #f9f9fb));
      color: var(--und-code-block-fg, var(--und-fg-default, #23252c));
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: space-between;
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-3, 0.75rem);
      border-block-end: var(--und-border-width-thin, 1px) solid
        var(--und-code-block-border, var(--und-border-subtle, #d6d8dd));
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .toolbar[hidden] {
      display: none;
    }

    .language {
      color: var(--und-fg-muted, #62646e);
      font-family: var(--und-typeface-code, ui-monospace, monospace);
      font-size: 0.8125em;
    }

    .actions {
      display: flex;
      gap: var(--und-space-1, 0.25rem);
      margin-inline-start: auto;
    }

    .action {
      box-sizing: border-box;
      display: inline-flex;
      gap: 0.375em;
      align-items: center;
      justify-content: center;
      min-inline-size: var(--und-target-min, 24px);
      min-block-size: var(--und-target-min, 24px);
      margin: 0;
      padding-block: 0;
      padding-inline: var(--und-space-2, 0.5rem);
      border: var(--und-border-width-thin, 1px) solid transparent;
      border-radius: var(--und-radius-sm, 0.25rem);
      background: transparent;
      color: var(--und-fg-default, #23252c);
      font: inherit;
      cursor: pointer;
    }

    .action:hover {
      background-color: var(--und-bg-muted-hover, #e9eaef);
    }

    .action[aria-pressed='true'] {
      border-color: var(--und-border-control, #8e909b);
      background-color: var(--und-bg-muted, #f1f2f6);
    }

    .action:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .action svg {
      inline-size: 1em;
      block-size: 1em;
    }

    .pre {
      --_lh: var(--und-code-block-line-height, 1.6);

      margin: 0;
      padding-block: var(--und-space-3, 0.75rem);
      padding-inline: var(--und-space-4, 1rem);
      overflow: auto;
      font-family: var(--und-typeface-code, ui-monospace, monospace);
      font-size: var(--und-code-block-font-size, 0.875rem);
      line-height: var(--_lh);
      tab-size: 2;
      white-space: pre;
    }

    .pre:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(var(--und-focus-ring-width, 2px) * -1);
    }

    :host([wrap]) .pre {
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }

    .code {
      display: block;
      min-inline-size: max-content;
      font: inherit;
    }

    :host([wrap]) .code {
      min-inline-size: 0;
    }

    .line {
      display: grid;
      grid-template-columns: var(--_gutter, 3ch) minmax(0, 1fr);
      gap: var(--und-space-4, 1rem);
      min-block-size: 1lh;
    }

    .ln {
      color: var(--und-fg-muted, #62646e);
      text-align: end;
      user-select: none;
    }

    .tok-keyword {
      color: var(--und-code-token-keyword, #4b4dd5);
    }

    .tok-string {
      color: var(--und-code-token-string, #03793c);
    }

    .tok-number {
      color: var(--und-code-token-number, #835d02);
    }

    .tok-comment {
      color: var(--und-code-token-comment, #62646e);
    }

    .tok-function {
      color: var(--und-code-token-function, #0065b7);
    }

    @media (pointer: coarse) {
      .action {
        min-inline-size: var(--und-target-min-coarse, 44px);
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .block {
        border-color: CanvasText;
      }

      .action {
        border-color: ButtonText;
        color: ButtonText;
      }

      .action[aria-pressed='true'] {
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
