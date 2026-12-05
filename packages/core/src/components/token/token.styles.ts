/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-token`. `.und-token` in `@und-ui/css` reads the same
 * `--und-*` properties (a parity test keeps them in step).
 */
export const tokenStyles = css`
  @layer und.components {
    :host {
      display: inline-flex;
      max-inline-size: 100%;
      vertical-align: middle;
    }

    :host([hidden]) {
      display: none;
    }

    .token {
      --_bg: var(
        --und-token-bg,
        color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent)
      );
      --_fg: var(--und-token-fg, var(--und-fg-default, #0a1317));
      --_height: var(--und-space-6, 1.5rem);

      box-sizing: border-box;
      display: inline-flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
      max-inline-size: 100%;
      min-block-size: var(--und-token-height, var(--_height));
      padding-block: 0;
      padding-inline: var(--und-space-2, 0.5rem);
      border: 0;
      border-radius: var(--und-token-radius, var(--und-radius-sm, 4px));
      background-color: var(--_bg);
      box-shadow: inset 0 0 0 var(--und-border-width-thin, 1px) var(--und-token-border, transparent);
      color: var(--_fg);
      font: inherit;
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: 1.6667;
      unicode-bidi: plaintext;
    }

    :host([size='sm']) .token {
      --_height: var(--und-space-5, 1.25rem);
    }

    :host([size='lg']) .token {
      --_height: 1.75rem;
    }

    :host([color='blue']) .token {
      --_bg: var(--und-token-bg, var(--und-color-blue-a5, #0171e333));
      --_fg: var(--und-token-fg, var(--und-color-blue-12, #042f97));
    }

    :host([color='cyan']) .token {
      --_bg: var(--und-token-bg, #03a7d733);
      --_fg: var(--und-token-fg, #014975);
    }

    :host([color='gray']) .token {
      --_bg: var(--und-token-bg, var(--und-color-gray-a5, #0a131733));
      --_fg: var(--und-token-fg, var(--und-color-gray-12, #0a1317));
    }

    :host([color='green']) .token {
      --_bg: var(--und-token-bg, var(--und-color-green-a5, #24bb5e33));
      --_fg: var(--und-token-fg, var(--und-color-green-12, #09441f));
    }

    :host([color='orange']) .token {
      --_bg: var(--und-token-bg, var(--und-color-saffron-a5, #f2790233));
      --_fg: var(--und-token-fg, var(--und-color-saffron-12, #6b2203));
    }

    :host([color='pink']) .token {
      --_bg: var(--und-token-bg, var(--und-color-pink-a5, #e638b333));
      --_fg: var(--und-token-fg, var(--und-color-pink-12, #650053));
    }

    :host([color='purple']) .token {
      --_bg: var(--und-token-bg, var(--und-color-indigo-a5, #7952ff33));
      --_fg: var(--und-token-fg, var(--und-color-indigo-12, #3e0697));
    }

    :host([color='red']) .token {
      --_bg: var(--und-token-bg, var(--und-color-red-a5, #e3193b33));
      --_fg: var(--und-token-fg, var(--und-color-red-12, #7b0210));
    }

    :host([color='teal']) .token {
      --_bg: var(--und-token-bg, var(--und-color-teal-a5, #0db7af33));
      --_fg: var(--und-token-fg, var(--und-color-teal-12, #083943));
    }

    :host([color='yellow']) .token {
      --_bg: var(--und-token-bg, var(--und-color-amber-a5, #e2a40033));
      --_fg: var(--und-token-fg, var(--und-color-amber-12, #753f07));
    }

    .token[data-removable] {
      padding-inline-end: var(--und-space-1, 0.25rem);
    }

    .label {
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      unicode-bidi: isolate;
    }

    ::slotted([slot='icon']) {
      display: inline-flex;
      flex: none;
      inline-size: 1em;
      block-size: 1em;
    }

    .remove {
      position: relative;
      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: var(--und-target-min, 24px);
      block-size: var(--und-target-min, 24px);
      margin-block: -4px;
      margin-inline: -4px;
      padding: 4px;
      border: 0;
      border-radius: 50%;
      background: transparent content-box;
      transition: background-color var(--und-duration-fast, 175ms)
        var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .remove:hover {
      background-color: var(
        --und-token-remove-hover,
        color-mix(in srgb, var(--und-fg-default, #0a1317) 5%, transparent)
      );
    }

    .remove:active {
      background-color: var(
        --und-token-remove-pressed,
        color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent)
      );
    }

    .remove:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
      outline-offset: 0;
    }

    .remove::before,
    .remove::after {
      position: absolute;
      inline-size: 8px;
      block-size: 1.5px;
      border-radius: 1px;
      background: currentcolor;
      content: '';
    }

    .remove::before {
      transform: rotate(45deg);
    }

    .remove::after {
      transform: rotate(-45deg);
    }

    :host([disabled]) .token {
      opacity: var(--und-disabled-opacity, 0.5);
    }

    :host([disabled]) .token .remove {
      cursor: default;
    }

    @media (prefers-reduced-motion: reduce) {
      .remove {
        transition: none;
      }
    }

    @media (pointer: coarse) {
      .remove {
        inline-size: var(--und-target-min-coarse, 44px);
        block-size: var(--und-target-min-coarse, 44px);
        margin-block: -14px;
        margin-inline: -14px;
        padding: 14px;
      }
    }

    @media (forced-colors: active) {
      .token {
        border: 1px solid CanvasText;
      }

      .remove::before,
      .remove::after {
        background: ButtonText;
      }

      .remove:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
