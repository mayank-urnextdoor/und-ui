import { css } from 'lit';

/** Shadow styles for `und-chat-message`. */
export const chatMessageStyles = css`
  @layer und.components {
    :host {
      display: block;
      color: var(--und-fg-default, #1b1d22);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-line-height-body, 1.6);
    }

    :host([hidden]) {
      display: none;
    }

    .base {
      --_bubble-bg: var(--und-chat-bubble-bg, var(--und-bg-subtle, #f4f5f7));
      --_bubble-fg: var(--und-chat-bubble-fg, var(--und-fg-default, #1b1d22));

      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--und-chat-message-gap, 0.75rem);
      align-items: start;
      padding-block: var(--und-chat-message-padding-block, 0.5rem);
    }

    .base.no-avatar {
      grid-template-columns: minmax(0, 1fr);
    }

    .avatar:not(.has-avatar) {
      display: none;
    }

    .main {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      min-inline-size: 0;
    }

    .header {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 0.5rem;
      align-items: baseline;
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .author {
      color: var(--und-fg-default, #1b1d22);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .status[data-status='error'] {
      color: var(--und-status-danger-fg, #b3261e);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .bubble {
      box-sizing: border-box;
      min-inline-size: 0;
      max-inline-size: var(--und-chat-bubble-max-width, 48rem);
      padding: var(--und-chat-bubble-padding, 0.625rem 0.875rem);
      border-radius: var(--und-chat-bubble-radius, var(--und-radius-control, 0.75rem));
      background: var(--_bubble-bg);
      color: var(--_bubble-fg);
      overflow-wrap: anywhere;
    }

    .bubble.empty {
      display: none;
    }

    :host([variant='user']) .base {
      --_bubble-bg: var(--und-chat-user-bubble-bg, var(--und-accent-solid, #4a45d1));
      --_bubble-fg: var(--und-chat-user-bubble-fg, var(--und-fg-on-accent, #fff));
    }

    :host([variant='user']) .main {
      align-items: flex-end;
    }

    :host([variant='user']) .header {
      justify-content: flex-end;
    }

    :host([variant='assistant']) .bubble,
    :host(:not([variant])) .bubble {
      background: transparent;
      padding-inline: 0;
    }

    :host([variant='system']) .base {
      grid-template-columns: minmax(0, 1fr);
      justify-items: center;
    }

    :host([variant='system']) .main {
      align-items: center;
      text-align: center;
    }

    :host([variant='system']) .bubble {
      background: transparent;
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .plain {
      white-space: pre-wrap;
    }

    .cursor {
      display: inline-block;
      inline-size: 0.5em;
      block-size: 1em;
      margin-inline-start: 0.1em;
      vertical-align: text-bottom;
      background: currentcolor;
      animation: und-chat-blink 1s steps(2, start) infinite;
    }

    @keyframes und-chat-blink {
      to {
        visibility: hidden;
      }
    }

    .tools,
    .sources {
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .tool {
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      border-radius: var(--und-radius-control, 0.375rem);
    }

    .tool + .tool {
      margin-block-start: 0.25rem;
    }

    .tool > summary {
      box-sizing: border-box;
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      padding: 0.25rem 0.75rem;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .tool > summary:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .tool-name {
      font-family: var(--und-font-mono, ui-monospace, 'SF Mono', Menlo, Consolas, monospace);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .tool-status {
      color: var(--und-fg-muted, #4a5059);
    }

    .tool-status[data-status='error'] {
      color: var(--und-status-danger-fg, #b3261e);
    }

    .tool-body {
      padding: 0.25rem 0.75rem 0.75rem;
    }

    .tool-body h4 {
      margin: 0.5rem 0 0.25rem;
      color: var(--und-fg-muted, #4a5059);
      font-size: inherit;
    }

    .tool-body pre {
      margin: 0;
      padding: 0.5rem;
      overflow: auto;
      border-radius: var(--und-radius-sm, 0.25rem);
      background: var(--und-bg-muted, #eceef2);
      font-family: var(--und-font-mono, ui-monospace, 'SF Mono', Menlo, Consolas, monospace);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .sources-title {
      margin: 0.25rem 0;
      color: var(--und-fg-muted, #4a5059);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .sources ol {
      margin: 0;
      padding-inline-start: 1.5rem;
    }

    .sources a {
      color: var(--und-accent-fg, #3f3ac0);
    }

    .sources a:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    @media (prefers-reduced-motion: reduce) {
      .cursor {
        animation: none;
        opacity: 0.6;
      }
    }

    @media (pointer: coarse) {
      .tool > summary {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .bubble {
        border: 1px solid CanvasText;
        background: Canvas;
        color: CanvasText;
      }

      .tool {
        border-color: CanvasText;
      }

      .cursor {
        background: CanvasText;
      }

      .sources a {
        color: LinkText;
      }
    }
  }
`;
