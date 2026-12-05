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
      min-block-size: var(--und-token-height, 1.25rem);
      padding-block: 0;
      padding-inline: 0.5rem;
      border: var(--und-border-width-thin, 1px) solid var(--und-token-border, transparent);
      border-radius: var(--und-token-radius, 0.25rem);
      background-color: var(--und-token-bg, var(--und-bg-muted, #f1f2f6));
      color: var(--und-token-fg, var(--und-fg-default, #23252c));
      font: inherit;
      font-size: var(--und-text-supporting-size, 0.75rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: var(--und-text-supporting-leading, 1rem);
      unicode-bidi: plaintext;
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
      inline-size: 0.625em;
      block-size: 2px;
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
