/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-chat-message`. */
export const chatMessageStyles = css`
  @layer und.components {
    :host {
      display: block;
      color: var(--und-fg-default, #1b1d22);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-text-body-sm-lh, 1.45);
    }

    :host([hidden]) {
      display: none;
    }

    .base {
      --_bubble-bg: var(--und-chat-bubble-bg, var(--und-bg-muted, #eceef2));
      --_bubble-fg: var(--und-chat-bubble-fg, var(--und-fg-default, #1b1d22));
      --_radius: var(--und-chat-bubble-radius, calc(1.25rem * var(--und-radius-factor, 1)));
      --_inner: var(--und-chat-bubble-radius-inner, var(--und-radius-sm, 4px));
      --_pad-inline: var(--und-space-4, 1rem);

      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--und-chat-message-gap, var(--und-space-2, 0.5rem));
      align-items: start;
    }

    @media (prefers-reduced-motion: no-preference) {
      .base {
        animation: und-chat-enter var(--und-duration-fast-max, 230ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }
    }

    @keyframes und-chat-enter {
      from {
        transform: translateY(var(--und-space-2, 0.5rem));
      }
    }

    .base.no-avatar {
      grid-template-columns: minmax(0, 1fr);
    }

    .avatar:not(.has-avatar) {
      display: none;
    }

    /* The avatar lines up with the bubble, below the name row. */
    .main {
      display: flex;
      flex-direction: column;
      gap: var(--und-space-1, 0.25rem);
      align-items: flex-start;
      min-inline-size: 0;
    }

    .header {
      display: flex;
      align-items: center;
      min-block-size: var(--und-space-5, 1.25rem);
      margin-block-end: calc(var(--und-space-1, 0.25rem) * -1.5);
      padding-inline: var(--_pad-inline);
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-space-5, 1.25rem);
    }

    .author {
      font-weight: var(--und-font-weight-regular, 400);
    }

    .header.empty,
    .meta.empty,
    .meta-extra.empty,
    .actions.empty,
    .bubble.empty {
      display: none;
    }

    .bubble {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      min-inline-size: 0;
      max-inline-size: min(100%, var(--und-chat-bubble-max-width, max(80%, 280px)));
      padding: var(--und-chat-bubble-padding, var(--und-space-3, 0.75rem) var(--_pad-inline));
      border-radius: var(--_radius);
      background: var(--_bubble-bg);
      color: var(--_bubble-fg);
      overflow-wrap: anywhere;
    }

    :host([bubble='ghost']) .bubble {
      padding-block: 0;
      background: transparent;
      color: var(--und-fg-default, #1b1d22);
    }

    :host([variant='user']) .base {
      --_bubble-bg: var(
        --und-chat-user-bubble-bg,
        var(--und-chat-bubble-bg, var(--und-bg-muted, #eceef2))
      );
      --_bubble-fg: var(
        --und-chat-user-bubble-fg,
        var(--und-chat-bubble-fg, var(--und-fg-default, #1b1d22))
      );

      grid-template-columns: minmax(0, 1fr) auto;
    }

    :host([variant='user']) .base.no-avatar {
      grid-template-columns: minmax(0, 1fr);
    }

    :host([variant='user']) .avatar {
      grid-row: 1;
      grid-column: 2;
    }

    :host([variant='user']) .main {
      grid-row: 1;
      grid-column: 1;
      align-items: flex-end;
    }

    /* Grouped bubbles: the sender-side corners tighten. Assistant bubbles
       tuck toward the inline start, user bubbles toward the inline end. */
    :host([group='first']:not([variant='user'])) .bubble {
      border-end-start-radius: var(--_inner);
    }

    :host([group='middle']:not([variant='user'])) .bubble {
      border-start-start-radius: var(--_inner);
      border-end-start-radius: var(--_inner);
    }

    :host([group='last']:not([variant='user'])) .bubble {
      border-start-start-radius: var(--_inner);
    }

    :host([group='first'][variant='user']) .bubble {
      border-end-end-radius: var(--_inner);
    }

    :host([group='middle'][variant='user']) .bubble {
      border-start-end-radius: var(--_inner);
      border-end-end-radius: var(--_inner);
    }

    :host([group='last'][variant='user']) .bubble {
      border-start-end-radius: var(--_inner);
    }

    :host([variant='system']) .base {
      grid-template-columns: minmax(0, 1fr);
      justify-items: center;
    }

    :host([variant='system']) .avatar,
    :host([variant='system']) .header {
      display: none;
    }

    :host([variant='system']) .main {
      align-items: center;
      max-inline-size: 90%;
      text-align: center;
    }

    :host([variant='system']) .bubble {
      padding: var(--und-space-1, 0.25rem) 0;
      background: transparent;
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-space-5, 1.25rem);
    }

    :host([variant='system'][divider]) .main {
      align-self: stretch;
      justify-self: stretch;
      max-inline-size: none;
    }

    :host([variant='system'][divider]) .bubble {
      flex-direction: row;
      gap: var(--und-space-3, 0.75rem);
      align-items: center;
      align-self: stretch;
      max-inline-size: none;
    }

    :host([variant='system'][divider]) .bubble::before,
    :host([variant='system'][divider]) .bubble::after {
      flex: 1 1 0;
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
      content: '';
    }

    /* Composed messages: the message lays out bubbles and other parts. */
    .base.composed {
      display: flex;
      gap: var(--_und-chat-avatar-gap, var(--und-space-2, 0.5rem));
      align-items: flex-start;
      max-inline-size: 100%;
      font-family: var(--und-typeface-body, inherit);
      font-size: var(--und-type-body-size, 0.875rem);
      line-height: var(--und-type-body-leading, 1.25rem);
    }

    .base.composed.no-avatar {
      gap: 0;
    }

    :host([variant='user']) .base.composed {
      flex-direction: row-reverse;
    }

    :host([variant='system']) .base.composed {
      justify-content: center;
    }

    .base.composed .avatar {
      flex-shrink: 0;
    }

    .base.composed.named .avatar {
      margin-block-start: var(--und-space-5, 1.25rem);
    }

    .base.composed .main {
      flex: 1;
      gap: 0;
    }

    :host([variant='system']) .base.composed .main {
      max-inline-size: 90%;
      text-align: start;
    }

    .base.composed .name {
      margin-block-end: var(--und-space-1, 0.25rem);
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-type-supporting-size, 0.75rem);
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: var(--und-type-supporting-leading, 1rem);
    }

    .base.composed .name.empty {
      display: none;
    }

    .children {
      display: flex;
      flex-direction: column;
      gap: var(--_und-chat-child-gap, var(--und-space-1, 0.25rem));
      align-items: flex-start;
      inline-size: 100%;
      min-inline-size: 0;
    }

    :host([variant='user']) .children {
      align-items: flex-end;
    }

    :host([variant='system']) .children {
      align-items: center;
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

    /* Typing indicator: three dots that rise in turn. */
    .typing {
      display: inline-flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
      block-size: var(--und-space-5, 1.25rem);
    }

    .typing > span {
      inline-size: 0.375rem;
      block-size: 0.375rem;
      border-radius: var(--und-radius-full, 9999px);
      background: currentcolor;
      opacity: 0.45;
      animation: und-chat-typing 1.2s var(--und-motion-ease-move, ease-in-out) infinite;
    }

    .typing > span:nth-child(2) {
      animation-delay: 0.15s;
    }

    .typing > span:nth-child(3) {
      animation-delay: 0.3s;
    }

    @keyframes und-chat-typing {
      0%,
      60%,
      100% {
        transform: none;
        opacity: 0.45;
      }

      30% {
        transform: translateY(-0.25rem);
        opacity: 1;
      }
    }

    /* Metadata: time, status and extras joined by a middle dot. */
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0 var(--und-space-1, 0.25rem);
      align-items: center;
      margin-block-start: calc(var(--und-space-1, 0.25rem) * -0.5);
      padding-inline: var(--_pad-inline);
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-space-5, 1.25rem);
    }

    .meta > :not(.empty) ~ :not(.empty)::before {
      margin-inline-end: var(--und-space-1, 0.25rem);
      content: '·';
    }

    .status {
      display: inline-flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
    }

    .status[data-status='error'] {
      color: var(--und-status-danger-fg, #b3261e);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .icon {
      flex: none;
      inline-size: var(--und-size-icon-xs, 12px);
      block-size: var(--und-size-icon-xs, 12px);
    }

    .status[data-status='sending'] .icon {
      animation: und-chat-pulse 1.5s ease-in-out infinite;
    }

    @keyframes und-chat-pulse {
      50% {
        opacity: 0.4;
      }
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
      padding-inline: calc(var(--_pad-inline) - var(--und-space-2, 0.5rem));
    }

    /* Tool calls: compact rows with a status icon, a monospace name, the
       target and the duration. Calls with input or output expand. */
    .tools,
    .sources {
      box-sizing: border-box;
      max-inline-size: 100%;
      padding-inline: var(--_pad-inline);
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-space-5, 1.25rem);
    }

    .tools {
      display: flex;
      flex-direction: column;
      min-inline-size: 0;
      margin-block-start: var(--und-space-1, 0.25rem);
    }

    .tool-list {
      display: flex;
      flex-direction: column;
    }

    .tool-row {
      position: relative;
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-inline-size: 0;
      min-block-size: var(--und-target-min, 24px);
      margin-inline: calc(var(--und-space-1, 0.25rem) * -1);
      padding: 0.125rem var(--und-space-1, 0.25rem);
      border-radius: var(--und-radius-element, 8px);
    }

    summary.tool-row {
      list-style: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    summary.tool-row::-webkit-details-marker {
      display: none;
    }

    @media (hover: hover) {
      summary.tool-row:hover {
        background: var(--und-scale-neutral-a3, var(--und-bg-muted, #eceef2));
      }
    }

    summary.tool-row:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(var(--und-focus-ring-width, 2px) * -1);
    }

    .tool-icon {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: var(--und-size-icon-sm, 16px);
      block-size: var(--und-size-icon-sm, 16px);
    }

    .tool-icon .icon,
    .chevron .icon {
      inline-size: 100%;
      block-size: 100%;
    }

    .tool-icon[data-status='done'] {
      color: var(--und-status-success-fg, #18794e);
    }

    .tool-icon[data-status='error'] {
      color: var(--und-status-danger-fg, #b3261e);
    }

    .tool-spinner {
      box-sizing: border-box;
      inline-size: 0.75rem;
      block-size: 0.75rem;
      border: 2px solid currentcolor;
      border-inline-end-color: transparent;
      border-radius: var(--und-radius-full, 9999px);
      animation: und-chat-spin var(--und-motion-spinner, 0.8s) linear infinite;
    }

    @keyframes und-chat-spin {
      to {
        transform: rotate(360deg);
      }
    }

    .tool-name {
      flex: 0 1 auto;
      min-inline-size: 4ch;
      overflow: hidden;
      font-family: var(--und-font-mono, ui-monospace, 'SF Mono', Menlo, Consolas, monospace);
      font-weight: var(--und-font-weight-medium, 500);
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* The status word is for assistive technology; the icon shows it. */
    .tool-status:not([data-status='error']) {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .tool-status[data-status='error'] {
      color: var(--und-status-danger-fg, #b3261e);
    }

    .tool-target {
      flex: 0 1 auto;
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .tool-duration {
      flex: none;
    }

    .group-label {
      font-weight: var(--und-font-weight-medium, 500);
    }

    .chevron {
      display: inline-flex;
      flex: none;
      inline-size: 0.875rem;
      block-size: 0.875rem;
    }

    details[open] > summary .chevron {
      transform: rotate(180deg);
    }

    @media (prefers-reduced-motion: no-preference) {
      .chevron {
        transition: transform var(--und-duration-fast, 175ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }
    }

    .tool-body {
      padding: 0 0 var(--und-space-2, 0.5rem) var(--und-space-6, 1.5rem);
    }

    .tool-body h4 {
      margin: var(--und-space-2, 0.5rem) 0 var(--und-space-1, 0.25rem);
      font-size: inherit;
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .tool-body pre {
      margin: 0;
      padding: var(--und-space-2, 0.5rem) var(--und-space-3, 0.75rem);
      overflow: auto;
      border-radius: var(--und-radius-element, 8px);
      background: var(--und-bg-subtle, #f4f5f7);
      color: var(--und-fg-default, #1b1d22);
      font-family: var(--und-font-mono, ui-monospace, 'SF Mono', Menlo, Consolas, monospace);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .sources-title {
      margin: var(--und-space-1, 0.25rem) 0;
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .sources ol {
      margin: 0;
      padding-inline-start: var(--und-space-5, 1.25rem);
    }

    .sources a {
      color: var(--und-accent-fg, #3f3ac0);
    }

    .sources a:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    @media (prefers-reduced-motion: reduce) {
      .cursor,
      .tool-spinner,
      .status .icon {
        animation: none;
        opacity: 0.6;
      }

      .tool-spinner {
        border-inline-end-color: currentcolor;
      }

      .typing > span {
        animation: none;
      }

      .typing > span:nth-child(2) {
        opacity: 0.7;
      }

      .typing > span:nth-child(3) {
        opacity: 1;
      }
    }

    @media (pointer: coarse) {
      summary.tool-row {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .bubble {
        border: 1px solid CanvasText;
        background: Canvas;
        color: CanvasText;
      }

      :host([bubble='ghost']) .bubble,
      :host([variant='system']) .bubble {
        border-color: transparent;
      }

      .cursor,
      .typing > span {
        background: CanvasText;
      }

      .sources a {
        color: LinkText;
      }
    }
  }
`;
