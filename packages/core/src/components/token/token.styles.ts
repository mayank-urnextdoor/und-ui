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
      box-sizing: border-box;
      display: inline-flex;
      gap: 0.25rem;
      align-items: center;
      max-inline-size: 100%;
      min-block-size: var(--und-token-height, var(--_h, 1.5rem));
      padding-block: 0;
      padding-inline: 0.5rem;
      border: var(--und-token-border-width, 0) solid var(--und-token-border, transparent);
      border-radius: var(--und-token-radius, var(--und-radius-inner, 0.375rem));
      background-color: var(--und-token-bg, var(--_tbg, var(--und-bg-muted, #0000000f)));
      color: var(--und-token-fg, var(--_tfg, var(--und-fg-default, #000)));
      font: inherit;
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: var(--und-text-caption-lh, 1.6667);
      unicode-bidi: plaintext;
    }

    .action {
      display: inline-flex;
      gap: inherit;
      align-items: center;
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .action:focus-visible {
      outline: none;
    }

    .token:has(.action:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    :host([clickable]:not([disabled])) .token:hover {
      background-image: linear-gradient(
        var(--und-bg-hover, #0000000d),
        var(--und-bg-hover, #0000000d)
      );
    }

    ::slotted([slot='end']) {
      flex: none;
    }

    :host([size='sm']) .token {
      --_h: 1.25rem;
    }

    :host([size='lg']) .token {
      --_h: 1.75rem;
    }

    :host([color='blue']) .token {
      --_tbg: var(--und-tone-blue-bg, #b9d7ff);
      --_tfg: var(--und-tone-blue-fg, #003978);
    }

    :host([color='cyan']) .token {
      --_tbg: var(--und-tone-cyan-bg, #9ae2f4);
      --_tfg: var(--und-tone-cyan-fg, #004351);
    }

    :host([color='gray']) .token {
      --_tbg: var(--und-tone-gray-bg, #e2e2e2);
      --_tfg: var(--und-tone-gray-fg, #1b1b1b);
    }

    :host([color='green']) .token {
      --_tbg: var(--und-tone-green-bg, #bce0bb);
      --_tfg: var(--und-tone-green-fg, #00490b);
    }

    :host([color='orange']) .token {
      --_tbg: var(--und-tone-orange-bg, #ffc7a1);
      --_tfg: var(--und-tone-orange-fg, #622700);
    }

    :host([color='pink']) .token {
      --_tbg: var(--und-tone-pink-bg, #ffc0d7);
      --_tfg: var(--und-tone-pink-fg, #70003f);
    }

    :host([color='purple']) .token {
      --_tbg: var(--und-tone-purple-bg, #f7d5ff);
      --_tfg: var(--und-tone-purple-fg, #5c0e6c);
    }

    :host([color='red']) .token {
      --_tbg: var(--und-tone-red-bg, #ffc4be);
      --_tfg: var(--und-tone-red-fg, #76000c);
    }

    :host([color='teal']) .token {
      --_tbg: var(--und-tone-teal-bg, #a9e2d6);
      --_tfg: var(--und-tone-teal-fg, #00463d);
    }

    :host([color='yellow']) .token {
      --_tbg: var(--und-tone-yellow-bg, #fae19e);
      --_tfg: var(--und-tone-yellow-fg, #4b3900);
    }
    .label {
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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
      margin: 0;
      margin-block: -0.25rem;
      margin-inline-end: -0.5rem;
      padding: 0;
      border: 0.25rem solid transparent;
      border-radius: 50%;
      background: transparent;
      background-clip: padding-box;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .remove:hover {
      background-color: color-mix(in srgb, currentcolor 12%, transparent);
    }

    .remove:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: 0;
    }

    .remove::before,
    .remove::after {
      position: absolute;
      /* Lucide x at 12px: 8.5px arms, 1px stroke. */
      inline-size: 0.53125rem;
      block-size: 1px;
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
      opacity: var(--und-disabled-opacity, 0.55);
    }

    @media (pointer: coarse) {
      .remove {
        inline-size: var(--und-target-min-coarse, 44px);
        block-size: var(--und-target-min-coarse, 44px);
        margin-block: -0.875rem;
        border-width: 0.875rem;
      }
    }

    @media (forced-colors: active) {
      .token {
        border-color: CanvasText;
      }

      .remove:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
