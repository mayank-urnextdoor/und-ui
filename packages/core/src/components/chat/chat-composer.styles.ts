import { css } from 'lit';

/** Shadow styles for `und-chat-composer`. */
export const chatComposerStyles = css`
  @layer und.components {
    :host {
      display: block;
      color: var(--und-fg-default, #1b1d22);
    }

    :host([hidden]) {
      display: none;
    }

    .base {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: var(--und-chat-composer-padding, 0.5rem);
      border: var(--und-border-width, 1px) solid var(--und-border-control, #8b909c);
      border-radius: var(--und-chat-composer-radius, 0.75rem);
      background: var(--und-bg-surface, #fff);
    }

    .base:focus-within {
      border-color: var(--und-focus-ring-color, #1f4fd1);
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: 0;
    }

    :host([disabled]) .base {
      opacity: var(--und-disabled-opacity, 0.5);
    }

    .row {
      display: flex;
      gap: 0.5rem;
      align-items: flex-end;
    }

    .field {
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .attachments:not(.has-content),
    .leading:not(.has-content),
    .hint:not(.has-content) {
      display: none;
    }

    .attachments {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .hint {
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .action {
      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: var(--und-chat-composer-button-size, 2.5rem);
      block-size: var(--und-chat-composer-button-size, 2.5rem);
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control, 0.5rem);
      background: var(--und-accent-solid, #4a45d1);
      color: var(--und-fg-on-accent, #fff);
      font: inherit;
      cursor: pointer;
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
      background: var(--und-bg-muted, #eceef2);
      color: var(--und-fg-muted, #4a5059);
      cursor: not-allowed;
    }

    .action.stop {
      background: var(--und-bg-inverse, #1b1d22);
      color: var(--und-fg-inverse, #fff);
    }

    .action svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
      fill: none;
      stroke: currentcolor;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-width: 2;
    }

    .action:dir(rtl) svg.send {
      transform: scaleX(-1);
    }

    .action svg.stop-icon {
      fill: currentcolor;
      stroke: none;
    }

    .spinner {
      inline-size: 1.125rem;
      block-size: 1.125rem;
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
      min-block-size: var(--und-chat-composer-min-height, 2.5rem);
      max-block-size: var(--und-chat-composer-max-height, 12rem);
      margin: 0;
      padding-block: 0.5rem;
      padding-inline: 0.5rem;
      overflow-y: auto;
      border: 0;
      background: transparent;
      color: inherit;
      field-sizing: content;
      font: inherit;
      line-height: 1.5;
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
  }
`;
