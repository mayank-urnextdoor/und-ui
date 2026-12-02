import { css } from 'lit';

/** Shadow styles for `und-chat-layout`. */
export const chatLayoutStyles = css`
  @layer und.components {
    :host {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      block-size: var(--und-chat-layout-height, 100%);
      min-block-size: 0;
      background: var(--und-chat-layout-bg, var(--und-bg-canvas, #fff));
      color: var(--und-fg-default, #1b1d22);
    }

    :host([hidden]) {
      display: none;
    }

    .header:not(.has-content) {
      display: none;
    }

    .stage {
      position: relative;
      display: flex;
      flex: 1 1 auto;
      min-block-size: 0;
    }

    .scroller {
      box-sizing: border-box;
      flex: 1 1 auto;
      min-inline-size: 0;
      padding-block: var(--und-chat-layout-padding-block, 1rem);
      padding-inline: var(--und-chat-layout-padding-inline, 1rem);
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    .scroller:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(var(--und-focus-ring-width, 2px) * -1);
    }

    .content {
      display: flex;
      flex-direction: column;
      gap: var(--und-chat-layout-gap, 0.5rem);
      max-inline-size: var(--und-chat-layout-max-width, 56rem);
      margin-inline: auto;
    }

    .jump {
      position: absolute;
      inset-block-end: 0.75rem;
      inset-inline: 0;
      box-sizing: border-box;
      inline-size: fit-content;
      min-block-size: var(--und-target-min, 24px);
      margin-inline: auto;
      padding: 0.375rem 1rem;
      border: var(--und-border-width, 1px) solid var(--und-border-default, #b9bdc7);
      border-radius: var(--und-chat-jump-radius, 999px);
      background: var(--und-bg-raised, #fff);
      box-shadow: var(--und-shadow-2, 0 4px 12px rgb(0 0 0 / 15%));
      color: var(--und-fg-default, #1b1d22);
      font: inherit;
      cursor: pointer;
    }

    .jump:hover {
      background: var(--und-bg-muted, #eceef2);
    }

    .jump:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .jump[hidden] {
      display: none;
    }

    .composer:not(.has-content) {
      display: none;
    }

    .composer {
      flex: none;
      padding-block: var(--und-chat-layout-composer-padding-block, 0.75rem);
      padding-inline: var(--und-chat-layout-padding-inline, 1rem);
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
    }

    @media (pointer: coarse) {
      .jump {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .jump,
      .composer {
        border-color: CanvasText;
      }

      .jump {
        background: ButtonFace;
        color: ButtonText;
      }
    }
  }
`;
