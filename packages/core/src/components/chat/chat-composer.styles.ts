/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-chat-composer`. */
export const chatComposerStyles = css`
  @layer und.components {
    :host {
      --_radius: var(--und-chat-composer-radius, var(--und-radius-chat, 1.75rem));
      --_pad: var(--und-chat-composer-padding, var(--und-space-3, 0.75rem));
      --_button: var(--und-chat-composer-button-size, 2rem);

      --_und-chat-composer-radius: var(--_radius);

      position: relative;
      z-index: 0;
      isolation: isolate;
      display: flex;
      flex-direction: column;
      color: var(--und-fg-default, #1b1d22);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-text-body-sm-lh, 1.45);
    }

    :host([hidden]) {
      display: none;
    }

    .base {
      position: relative;
      z-index: 2;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--und-space-2, 0.5rem);
      padding: calc(var(--_pad) - var(--und-border-width, 1px));
      border: var(--und-border-width, 1px) solid var(--und-chat-composer-border, transparent);
      border-radius: var(--_radius);
      background: var(--und-bg-raised, #fff);
      box-shadow: var(--und-shadow-1, 0 1px 3px rgb(0 0 0 / 10%));
      cursor: text;
    }

    @media (prefers-reduced-motion: no-preference) {
      .base {
        transition:
          box-shadow var(--und-duration-fast, 175ms)
            var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
          border-color var(--und-duration-fast, 175ms)
            var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }
    }

    @media (hover: hover) {
      :host(:not([disabled], [elevation='none'])) .base:hover {
        box-shadow: var(--und-shadow-2, 0 4px 12px rgb(0 0 0 / 15%));
      }

      :host([elevation='none']:not([disabled])) .base:hover:not(:focus-within) {
        border-color: var(--und-border-control-hover, #6f7582);
      }
    }

    :host([elevation='none']) .base {
      border-color: var(--und-border-control, #8b909c);
      box-shadow: none;
    }

    .base:focus-within {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: 0;
      box-shadow: var(--und-shadow-2, 0 4px 12px rgb(0 0 0 / 15%));
    }

    :host([elevation='none']) .base:focus-within {
      border-color: transparent;
      box-shadow: none;
    }

    :host([disabled]) .base {
      cursor: default;
      opacity: var(--und-disabled-opacity, 0.5);
    }

    /* Drawer: a muted panel tucked behind the top edge of the surface. */
    .drawer {
      box-sizing: border-box;
      margin-block-end: calc(var(--_radius) * -1);
      margin-inline: var(--und-space-3, 0.75rem);
      padding: var(--und-space-2, 0.5rem) var(--und-space-3, 0.75rem)
        calc(var(--und-space-2, 0.5rem) + var(--_radius));
      border-start-start-radius: var(--_radius);
      border-start-end-radius: var(--_radius);
      background: var(--und-bg-muted, #eceef2);
      font-size: var(--und-text-caption-size, 0.75rem);
    }

    .drawer.bare {
      display: contents;
    }

    /* Header row: actions at the start, context (a meter) at the end. */
    .header {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: space-between;
      min-block-size: 28px;
    }

    .header-actions,
    .header-context {
      display: flex;
      align-items: center;
    }

    .header-actions {
      gap: var(--und-space-1, 0.25rem);
    }

    .header-context {
      gap: var(--und-space-2, 0.5rem);
      margin-inline-start: auto;
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-type-supporting-size, 0.75rem);
      line-height: var(--und-type-supporting-leading, 1rem);
    }

    /* Status bar tucked behind the top or bottom edge of the surface. */
    .status {
      position: relative;
      z-index: 0;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      padding-inline: var(--und-space-4, 1rem);
      font-size: var(--und-type-supporting-size, 0.75rem);
      line-height: var(--und-type-supporting-leading, 1rem);
    }

    .status .icon {
      flex: none;
      inline-size: var(--und-size-icon-md, 20px);
      block-size: var(--und-size-icon-md, 20px);
    }

    .status.top {
      margin-block-end: calc(var(--_radius) * -1);
      padding-block: var(--_pad) calc(var(--_pad) + var(--_radius));
      border-start-start-radius: var(--_radius);
      border-start-end-radius: var(--_radius);
    }

    .status.bottom {
      margin-block-start: calc(var(--_radius) * -1);
      padding-block: calc(var(--_pad) + var(--_radius)) var(--_pad);
      border-end-start-radius: var(--_radius);
      border-end-end-radius: var(--_radius);
    }

    .status[data-type='error'] {
      background: var(--und-status-danger-bg, #ffc4be);
      color: var(--und-status-danger-fg-strong, #76000c);
    }

    .status[data-type='warning'] {
      background: var(--und-status-warning-bg, #fae19e);
      color: var(--und-status-warning-fg-strong, #4a3a00);
    }

    .header:not(.has-content),
    .drawer:not(.has-content),
    .attachments:not(.has-content),
    .leading:not(.has-content),
    .trailing-slot:not(.has-content),
    .hint:not(.has-content) {
      display: none;
    }

    .attachments {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-1, 0.25rem);
    }

    .field {
      position: relative;
      min-inline-size: 0;
    }

    /* Placeholder of the token editor (a contenteditable has none of its own). */
    .placeholder {
      position: absolute;
      inset-block-start: 0;
      inset-inline: 0;
      padding-inline: var(--und-space-1, 0.25rem);
      overflow: hidden;
      color: var(--und-fg-muted, #4a5059);
      line-height: 1.375rem;
      text-overflow: ellipsis;
      white-space: nowrap;
      pointer-events: none;
      user-select: none;
    }

    .footer {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: space-between;
      min-block-size: var(--_button);
    }

    .leading,
    .trailing,
    .trailing-slot {
      display: flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
    }

    .leading {
      flex-wrap: wrap;
      min-inline-size: 0;
    }

    .trailing {
      flex: none;
      margin-inline-start: auto;
    }

    .hint {
      padding: var(--und-space-1, 0.25rem) var(--und-space-4, 1rem) 0;
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-space-5, 1.25rem);
    }

    .action {
      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: var(--_button);
      block-size: var(--_button);
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-full, 9999px);
      background: var(--und-accent-solid, #4a45d1);
      color: var(--und-fg-on-accent, #fff);
      font: inherit;
      cursor: pointer;
    }

    @media (prefers-reduced-motion: no-preference) {
      .action {
        transition:
          background-color var(--und-motion-hover, 130ms) ease,
          transform var(--und-motion-press, 90ms) ease;
      }

      .action:active:not(:disabled, [aria-disabled='true']) {
        transform: scale(var(--und-motion-press-scale, 0.96));
      }
    }

    .action:hover:not(:disabled, [aria-disabled='true']) {
      background: var(--und-accent-solid-hover, #3f3ac0);
    }

    .action:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .action:disabled,
    .action[aria-disabled='true'] {
      cursor: not-allowed;
      opacity: 0.5;
    }

    .action.stop,
    .action.stop:hover:not(:disabled) {
      background: var(--und-bg-muted, rgb(0 0 0 / 6%));
      color: var(--und-fg-default, #000);
    }

    .action.dictation {
      background: transparent;
      color: var(--und-fg-muted, #4a5059);
    }

    .action.dictation:hover:not(:disabled) {
      background: var(--und-bg-muted, #eceef2);
      color: var(--und-fg-default, #1b1d22);
    }

    .action.dictation[aria-pressed='true'] {
      background: var(--und-accent-bg, #ebebff);
      color: var(--und-accent-fg, #3f3ac0);
      animation: und-composer-listen 1.6s ease-in-out infinite;
    }

    .action.dictation:disabled {
      background: transparent;
      color: var(--und-fg-disabled, #b9bdc7);
    }

    @keyframes und-composer-listen {
      50% {
        box-shadow: 0 0 0 var(--und-space-1, 0.25rem) var(--und-accent-bg, #ebebff);
      }
    }

    .action .icon {
      inline-size: var(--und-size-icon-sm, 16px);
      block-size: var(--und-size-icon-sm, 16px);
    }

    .action svg.stop-icon {
      inline-size: var(--und-size-icon-md, 20px);
      block-size: var(--und-size-icon-md, 20px);
      fill: currentcolor;
    }

    .spinner {
      box-sizing: border-box;
      inline-size: 1rem;
      block-size: 1rem;
      border: 2px solid currentcolor;
      border-block-start-color: transparent;
      border-radius: 50%;
      animation: und-composer-spin var(--und-motion-spinner, 0.8s) linear infinite;
    }

    @keyframes und-composer-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .spinner {
        border-block-start-color: currentcolor;
        animation: none;
        opacity: 0.6;
      }

      .action.dictation[aria-pressed='true'] {
        animation: none;
      }
    }

    @media (pointer: coarse) {
      .action {
        min-inline-size: var(--und-target-min-coarse, 44px);
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .base {
        border-color: CanvasText;
      }

      .base:focus-within {
        outline-color: Highlight;
      }

      .action {
        border: 1px solid ButtonText;
        background: ButtonFace;
        color: ButtonText;
      }

      .action.dictation[aria-pressed='true'] {
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }

      .action:disabled,
      .action[aria-disabled='true'] {
        border-color: GrayText;
        color: GrayText;
      }
    }
  }
`;

/** Light-DOM styles for the `<textarea>` inside `und-chat-composer`. */
export const chatComposerLightStyles = css`
  @layer und.components {
    :where(und-chat-composer) > textarea {
      box-sizing: border-box;
      display: block;
      inline-size: 100%;
      min-block-size: var(--und-chat-composer-min-height, 1.375rem);
      max-block-size: var(--und-chat-composer-max-height, 11rem);
      margin: 0;
      padding: 0 var(--und-space-1, 0.25rem);
      overflow-y: auto;
      border: 0;
      background: transparent;
      color: inherit;
      caret-color: var(--und-accent-solid, #4a45d1);
      field-sizing: content;
      font: inherit;
      /* Astryx sets the composer line at 22px. */
      line-height: 1.375rem;
      outline: none;
      resize: none;
    }

    :where(und-chat-composer) > textarea::placeholder {
      color: var(--und-fg-muted, #4a5059);
      opacity: 1;
    }

    :where(und-chat-composer) > textarea:disabled {
      cursor: not-allowed;
    }

    /* 16px text on touch screens, so iOS does not zoom on focus (Astryx's
       field is 16px there; und-text-field does the same). */
    @media (pointer: coarse) {
      :where(und-chat-composer) > textarea {
        font-size: max(1rem, 16px);
      }
    }
  }
`;
