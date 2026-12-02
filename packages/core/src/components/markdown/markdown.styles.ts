import { css } from 'lit';

/**
 * Shadow styles for `und-markdown`. The rendered nodes live inside the shadow
 * root, so they are styled here.
 */
export const markdownStyles = css`
  @layer und.components {
    :host {
      display: block;
      color: var(--und-fg-default, #1b1d22);
      line-height: var(--und-line-height-body, 1.6);
      overflow-wrap: anywhere;
    }

    :host([hidden]) {
      display: none;
    }

    .content > :first-child {
      margin-block-start: 0;
    }

    .content > :last-child {
      margin-block-end: 0;
    }

    p,
    ul,
    ol,
    blockquote,
    pre,
    .und-markdown__table-wrap {
      margin-block: var(--und-markdown-block-gap, 0.75em);
    }

    .und-markdown__heading {
      margin-block: var(--und-markdown-heading-gap, 1em) 0.4em;
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: 1.3;
    }

    li > p {
      margin-block: 0.25em;
    }

    ul,
    ol {
      padding-inline-start: 1.5em;
    }

    .und-markdown__link {
      color: var(--und-accent-fg, #3f3ac0);
      text-decoration: underline;
      text-underline-offset: 0.15em;
    }

    .und-markdown__link:hover {
      text-decoration-thickness: 2px;
    }

    .und-markdown__link:focus-visible,
    .und-markdown__code-block:focus-visible,
    .und-markdown__table-wrap:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .und-markdown__inline-code,
    .und-markdown__code-block {
      font-family: var(--und-font-mono, ui-monospace, 'SF Mono', Menlo, Consolas, monospace);
      font-size: 0.9em;
    }

    .und-markdown__inline-code {
      padding: 0.1em 0.35em;
      border-radius: var(--und-radius-sm, 0.25rem);
      background: var(--und-bg-muted, #eceef2);
    }

    .und-markdown__code-block {
      box-sizing: border-box;
      padding: var(--und-markdown-code-padding, 0.75rem 1rem);
      overflow: auto;
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      border-radius: var(--und-radius-control, 0.375rem);
      background: var(--und-bg-subtle, #f4f5f7);
      line-height: 1.5;
      white-space: pre;
      overflow-wrap: normal;
      unicode-bidi: plaintext;
    }

    .und-markdown__code-block code {
      font: inherit;
    }

    .und-markdown__quote {
      padding-inline-start: 1em;
      border-inline-start: var(--und-border-width-thick, 3px) solid
        var(--und-border-default, #b9bdc7);
      color: var(--und-fg-muted, #4a5059);
    }

    .und-markdown__rule {
      margin-block: 1em;
      border: 0;
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
    }

    .und-markdown__table-wrap {
      overflow-x: auto;
    }

    .und-markdown__table {
      border-collapse: collapse;
      min-inline-size: 100%;
    }

    .und-markdown__table th,
    .und-markdown__table td {
      padding: 0.4em 0.75em;
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      text-align: start;
    }

    .und-markdown__table th {
      background: var(--und-bg-subtle, #f4f5f7);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .und-markdown__cursor {
      display: inline-block;
      inline-size: 0.5em;
      block-size: 1em;
      margin-inline-start: 0.1em;
      vertical-align: text-bottom;
      background: currentcolor;
      animation: und-markdown-blink 1s steps(2, start) infinite;
    }

    @keyframes und-markdown-blink {
      to {
        visibility: hidden;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-markdown__cursor {
        animation: none;
        opacity: 0.6;
      }
    }

    @media (forced-colors: active) {
      .und-markdown__link {
        color: LinkText;
      }

      .und-markdown__inline-code,
      .und-markdown__code-block,
      .und-markdown__table th {
        background: Canvas;
      }

      .und-markdown__code-block,
      .und-markdown__table th,
      .und-markdown__table td,
      .und-markdown__quote {
        border-color: CanvasText;
      }

      .und-markdown__cursor {
        background: CanvasText;
      }
    }
  }
`;
