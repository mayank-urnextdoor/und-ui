/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-chat-layout`. */
export const chatLayoutStyles = css`
  @layer und.components {
    :host {
      --_max: var(--und-chat-layout-max-width, 50rem);
      --_pad-inline: var(--und-chat-layout-padding-inline, var(--und-space-4, 1rem));
      --_bg: var(--und-chat-layout-bg, var(--und-bg-canvas, #fff));
      --_blur-size: 6.25rem;
      --_blur-fade: 2.25rem;

      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      block-size: var(--und-chat-layout-height, 100%);
      min-block-size: 0;
      background: var(--_bg);
      color: var(--und-fg-default, #1b1d22);
    }

    :host([hidden]) {
      display: none;
    }

    /* Its own rule: an unsupported :state() must not void another rule. */
    :host(:state(list-mode)) {
      background: transparent;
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
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      min-inline-size: 0;
      padding-block: var(--und-chat-layout-padding-block, var(--und-space-4, 1rem));
      padding-inline: var(--_pad-inline);
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    .scroller:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(var(--und-focus-ring-width, 2px) * -1);
    }

    /* Short conversations sit at the bottom, next to the composer. */
    .content {
      box-sizing: border-box;
      display: flex;
      flex: none;
      flex-direction: column;
      gap: var(--und-chat-layout-gap, var(--und-space-4, 1rem));
      inline-size: 100%;
      max-inline-size: var(--_max);
      margin-block-start: auto;
      margin-inline: auto;
    }

    .empty {
      display: flex;
      flex: 1 1 auto;
      align-items: center;
      justify-content: center;
      min-block-size: 0;
    }

    .empty:not(.has-content) {
      display: none;
    }

    /* Scroll-to-bottom: a round icon button that widens to a labelled pill
       when new content arrives. */
    .jump {
      position: absolute;
      inset-block-end: var(--und-space-3, 0.75rem);
      inset-inline: 0;
      box-sizing: border-box;
      display: inline-flex;
      gap: var(--und-space-1-5, 0.375rem);
      align-items: center;
      justify-content: center;
      inline-size: fit-content;
      min-inline-size: var(--und-size-control-compact-md, 2rem);
      block-size: var(--und-size-control-compact-md, 2rem);
      margin-inline: auto;
      padding: 0 var(--und-space-2, 0.5rem);
      border: 0;
      border-radius: var(--und-radius-full, 9999px);
      background: var(--und-bg-raised, #fff);
      box-shadow: var(--und-shadow-2, 0 4px 12px rgb(0 0 0 / 15%));
      color: var(--und-fg-default, #1b1d22);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-weight: var(--und-font-weight-medium, 500);
      white-space: nowrap;
      cursor: pointer;
    }

    .jump.expanded {
      padding-inline-end: var(--und-space-3, 0.75rem);
    }

    .jump .icon {
      flex: none;
      inline-size: var(--und-size-icon-md, 20px);
      block-size: var(--und-size-icon-md, 20px);
    }

    .jump:not(.expanded) .jump-label {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    @media (prefers-reduced-motion: no-preference) {
      .jump:not([hidden]) {
        animation: und-chat-jump-in var(--und-duration-fast, 175ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }
    }

    @keyframes und-chat-jump-in {
      from {
        transform: translateY(var(--und-space-2, 0.5rem)) scale(0.9);
      }
    }

    .jump:hover {
      background-image: linear-gradient(
        var(--und-bg-hover, #0000000f),
        var(--und-bg-hover, #0000000f)
      );
    }

    .jump:active {
      background-image: linear-gradient(
        var(--und-bg-pressed, #0000001a),
        var(--und-bg-pressed, #0000001a)
      );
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

    /* The composer docks below the list; a soft fade lets messages run
       under its top edge. */
    .composer {
      position: relative;
      flex: none;
      padding-block: 0 var(--und-chat-layout-composer-padding-block, var(--und-space-3, 0.75rem));
      padding-inline: var(--_pad-inline);
    }

    /* A soft fade and a blur let messages run under the composer's top edge. */
    .composer::before {
      position: absolute;
      inset-block-end: 0;
      inset-inline: 0;
      block-size: var(--_blur-size);
      mask-image: linear-gradient(to bottom, transparent, #000 var(--_blur-fade));
      backdrop-filter: blur(12px);
      background: linear-gradient(to bottom, transparent, var(--_bg));
      content: '';
      pointer-events: none;
    }

    :host([density='compact']) {
      --_blur-size: 5rem;
      --_blur-fade: 1.5rem;
    }

    :host([density='spacious']) {
      --_blur-size: 7.5rem;
      --_blur-fade: 3rem;
    }

    /* With an und-chat-message-list inside, the list owns the spacing. */
    .scroller.list-mode {
      padding: 0;
    }

    .scroller.list-mode .content {
      flex: 1 0 auto;
      gap: 0;
      max-inline-size: none;
      margin-block-start: 0;
      padding-block-end: var(--und-space-6, 1.5rem);
    }

    /* As in Astryx, the dock keeps room for the scroll button above the composer. */
    .composer.list-mode {
      padding: 0 var(--und-space-3, 0.75rem) var(--und-space-3, 0.75rem);
      border-block-start: calc(var(--und-size-element-md, 2rem) + var(--und-space-3, 0.75rem)) solid
        transparent;
    }

    .scroller.list-mode ~ .jump {
      z-index: 2;
      inset-block-end: calc(var(--und-size-element-md, 2rem) * -1);
    }

    .composer.list-mode::before {
      background: none;
    }

    :host([density='compact']) .composer.list-mode {
      padding-inline: var(--und-space-2, 0.5rem);
      padding-block-end: var(--und-space-2, 0.5rem);
    }

    :host([density='spacious']) .composer.list-mode {
      padding-inline: var(--und-space-4, 1rem);
    }

    :host([density='spacious']) .list-mode .content,
    :host([density='spacious']) .composer.list-mode .dock {
      max-inline-size: 800px;
    }

    .composer.list-mode .dock {
      max-inline-size: none;
    }

    .dock {
      position: relative;
      max-inline-size: var(--_max);
      margin-inline: auto;
    }

    @media (pointer: coarse) {
      .jump {
        min-inline-size: var(--und-target-min-coarse, 44px);
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .jump {
        border: 1px solid CanvasText;
        background: ButtonFace;
        color: ButtonText;
      }

      .composer::before {
        display: none;
      }
    }
  }
`;
