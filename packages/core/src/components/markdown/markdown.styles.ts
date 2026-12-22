/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-markdown`. The rendered nodes live inside the shadow
 * root, so they are styled here.
 *
 * Type scale: body 14/20, headings by Markdown level (`#` 24/32, `##` 20/28,
 * `###` 17/24, `####` 14/20, `#####` and `######` 12/20). Block spacing comes
 * in two densities; `density="compact"` tightens it for chat bubbles.
 */
export const markdownStyles = css`
  @layer und.components {
    :host {
      /* Default density: 12px text blocks, 16px boxed blocks, 24px rules. */
      --_md-gap-text: var(--und-space-3, 0.75rem);
      --_md-gap-box: var(--und-space-4, 1rem);
      --_md-gap-rule: var(--und-space-6, 1.5rem);
      --_md-major-start: var(--und-space-6, 1.5rem);
      --_md-major-end: var(--und-space-3, 0.75rem);
      --_md-minor-start: var(--und-space-4, 1rem);
      --_md-minor-end: var(--und-space-2, 0.5rem);

      display: block;
      color: var(--und-fg-default, #1b1d22);
      font-family: var(--und-typeface-body, system-ui, sans-serif);
      font-size: var(--und-markdown-font-size, var(--und-text-body-sm-size, 0.875rem));
      line-height: var(--und-markdown-line-height, 1.4286);
      overflow-wrap: anywhere;
    }

    :host([density='compact']) {
      --_md-gap-text: var(--und-space-1, 0.25rem);
      --_md-gap-box: var(--und-space-2, 0.5rem);
      --_md-gap-rule: var(--und-space-3, 0.75rem);
      --_md-major-start: var(--und-space-4, 1rem);
      --_md-major-end: var(--und-space-2, 0.5rem);
      --_md-minor-start: var(--und-space-3, 0.75rem);
      --_md-minor-end: var(--und-space-1, 0.25rem);
    }

    :host([hidden]) {
      display: none;
    }

    .content > :first-child,
    .content > .und-markdown__heading:first-child {
      margin-block-start: 0;
    }

    .content > :last-child,
    .content > .und-markdown__heading:last-child {
      margin-block-end: 0;
    }

    p,
    ul,
    ol {
      margin-block: var(--und-markdown-block-gap, var(--_md-gap-text));
    }

    blockquote,
    und-code-block,
    .und-markdown__table-wrap {
      margin-block: var(--und-markdown-block-gap, var(--_md-gap-box));
    }

    /* ---------------------------------------------------------- headings */

    .und-markdown__heading {
      margin-block: var(--und-markdown-heading-gap, var(--_md-minor-start)) var(--_md-minor-end);
      color: var(--und-fg-default, #1b1d22);
      font-family: var(--und-typeface-heading, inherit);
      font-size: var(--und-markdown-h4-size, var(--und-text-body-sm-size, 0.875rem));
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: 1.4286;
      letter-spacing: normal;
    }

    .und-markdown__heading[data-level='1'],
    .und-markdown__heading[data-level='2'] {
      margin-block: var(--und-markdown-heading-gap, var(--_md-major-start)) var(--_md-major-end);
    }

    .und-markdown__heading[data-level='1'] {
      font-size: var(--und-markdown-h1-size, 1.5rem);
      line-height: 1.3333;
    }

    .und-markdown__heading[data-level='2'] {
      font-size: var(--und-markdown-h2-size, 1.25rem);
      line-height: 1.4;
    }

    .und-markdown__heading[data-level='3'] {
      font-size: var(--und-markdown-h3-size, 1.0625rem);
      line-height: 1.4118;
    }

    .und-markdown__heading[data-level='5'],
    .und-markdown__heading[data-level='6'] {
      font-size: var(--und-markdown-h5-size, var(--und-text-caption-size, 0.75rem));
      line-height: 1.6667;
    }

    /* ------------------------------------------------------------ inline */

    strong {
      font-weight: var(--und-font-weight-semibold, 600);
    }

    s {
      color: var(--und-fg-muted, #4a5059);
    }

    .und-markdown__link {
      border-radius: var(--und-radius-xs, 2px);
      color: var(--und-markdown-link-color, inherit);
      text-decoration: underline;
      text-decoration-thickness: 1px;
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

    .und-markdown__inline-code {
      padding: 0 var(--und-space-1, 0.25rem);
      border-radius: var(--und-radius-sm, 0.25rem);
      background: var(--und-bg-muted, #eceef2);
      font-family: var(--und-typeface-code, ui-monospace, 'SF Mono', Menlo, Consolas, monospace);
      font-size: 1em;
      word-break: break-word;
    }

    td .und-markdown__inline-code,
    th .und-markdown__inline-code {
      word-break: normal;
    }

    und-code-block.und-markdown__code-block {
      display: block;
      max-inline-size: 100%;
    }

    /* ---------------------------------------------- quote, lists, rule */

    .und-markdown__quote {
      margin-inline: 0;
      padding-inline-start: var(--und-space-4, 1rem);
      border-inline-start: var(--und-border-width, 1px) solid var(--und-border-default, #b9bdc7);
      color: var(--und-fg-muted, #4a5059);
    }

    .und-markdown__quote > :first-child {
      margin-block-start: 0;
    }

    .und-markdown__quote > :last-child {
      margin-block-end: 0;
    }

    ul,
    ol {
      padding-inline-start: var(--und-markdown-list-indent, var(--und-space-6, 1.5rem));
    }

    li {
      padding-block: var(--und-space-1, 0.25rem);
    }

    li + li {
      margin-block-start: var(--und-space-px, 1px);
    }

    li.und-markdown__task {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: flex-start;
      margin-inline-start: calc(-1 * var(--und-markdown-list-indent, var(--und-space-6, 1.5rem)));
      list-style: none;
    }

    .und-markdown__task-box {
      flex: none;
      box-sizing: border-box;
      inline-size: 1rem;
      block-size: 1rem;
      margin: 0.125rem 0 0;
      appearance: none;
      border: var(--und-border-width, 1px) solid var(--und-border-strong, #8b8f99);
      border-radius: var(--und-radius-xs, 4px);
      background: var(--und-bg-surface, #fff);
    }

    .und-markdown__task-box:checked {
      border-color: var(--und-fg-default, #1b1d22);
      background: var(--und-fg-default, #1b1d22);
    }

    .und-markdown__task-box:checked::after {
      display: block;
      inline-size: 0.3rem;
      block-size: 0.55rem;
      margin: 0.0625rem auto 0;
      border: solid var(--und-bg-surface, #fff);
      border-width: 0 2px 2px 0;
      content: '';
      transform: rotate(45deg);
    }

    li.und-markdown__task > div > p {
      margin-block: 0;
    }

    li > p {
      margin-block: 0;
    }

    li > ul,
    li > ol {
      margin-block: var(--und-space-1, 0.25rem) 0;
    }

    .und-markdown__rule {
      margin-block: var(--_md-gap-rule);
      border: 0;
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
    }

    /* ------------------------------------------------------------ tables */

    .und-markdown__table-wrap {
      max-inline-size: 100%;
      overflow-x: auto;
    }

    .und-markdown__table {
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      border-collapse: collapse;
    }

    .und-markdown__table th,
    .und-markdown__table td {
      padding: var(--und-space-2, 0.5rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      text-align: start;
      vertical-align: top;
    }

    .und-markdown__table th {
      color: var(--und-fg-muted, #4a5059);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    /* ------------------------------------------------------------ cursor */

    .und-markdown__cursor {
      display: inline-block;
      inline-size: 0.5em;
      block-size: 1em;
      margin-inline-start: 0.1em;
      border-radius: 1px;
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
      .und-markdown__table,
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
