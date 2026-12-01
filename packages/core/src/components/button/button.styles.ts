import { css } from 'lit';

/**
 * Shadow styles for `und-button`. Every value reads a `--und-*` custom
 * property with a literal fallback, so the component is usable before the
 * token package exists. `@und-ui/css` (`.und-button`) reads the same
 * properties; a test keeps the two property lists in sync.
 */
export const buttonStyles = css`
  @layer und.components {
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    :host([full-width]) {
      display: flex;
    }

    :host([hidden]) {
      display: none;
    }

    .button {
      --_tone: var(--und-button-tone, var(--und-color-accent, #1f4fd1));
      --_on-tone: var(--und-button-on-tone, var(--und-color-on-accent, #fff));
      --_bg: var(--_tone);
      --_fg: var(--_on-tone);
      --_border: var(--_tone);
      --_height: var(--und-button-height, 2.5rem);

      box-sizing: border-box;
      display: inline-flex;
      flex: 1 1 auto;
      gap: var(--und-button-gap, 0.5em);
      align-items: center;
      justify-content: center;
      min-block-size: var(--_height);
      min-inline-size: var(--und-target-min, 24px);
      margin: 0;
      padding-block: 0;
      padding-inline: var(--und-button-padding-inline, 1rem);
      border: var(--und-border-width, 1px) solid var(--_border);
      border-radius: var(--und-button-radius, var(--und-radius-control, 0.375rem));
      background: var(--_bg);
      color: var(--_fg);
      font: inherit;
      font-size: var(--und-button-font-size, 1rem);
      font-weight: var(--und-button-font-weight, 600);
      line-height: 1.5;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color var(--und-duration-fast, 120ms) ease,
        border-color var(--und-duration-fast, 120ms) ease,
        color var(--und-duration-fast, 120ms) ease;
    }

    .button:hover {
      --_bg: color-mix(in srgb, var(--_tone) 85%, #000);
      --_border: color-mix(in srgb, var(--_tone) 85%, #000);
    }

    .button:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    /* Tones */
    :host([tone='neutral']) .button {
      --_tone: var(--und-color-neutral, #3d434b);
      --_on-tone: var(--und-color-on-neutral, #fff);
    }

    :host([tone='danger']) .button {
      --_tone: var(--und-color-danger, #b3261e);
      --_on-tone: var(--und-color-on-danger, #fff);
    }

    :host([tone='success']) .button {
      --_tone: var(--und-color-success, #1b6e35);
      --_on-tone: var(--und-color-on-success, #fff);
    }

    :host([tone='warning']) .button {
      --_tone: var(--und-color-warning, #7a4f00);
      --_on-tone: var(--und-color-on-warning, #fff);
    }

    /* Variants */
    :host([variant='soft']) .button {
      --_bg: color-mix(in srgb, var(--_tone) 12%, transparent);
      --_fg: var(--_tone);
      --_border: transparent;
    }

    :host([variant='outline']) .button {
      --_bg: transparent;
      --_fg: var(--_tone);
    }

    :host([variant='ghost']) .button,
    :host([variant='link']) .button {
      --_bg: transparent;
      --_fg: var(--_tone);
      --_border: transparent;
    }

    :host([variant='soft']) .button:hover,
    :host([variant='outline']) .button:hover,
    :host([variant='ghost']) .button:hover {
      --_bg: color-mix(in srgb, var(--_tone) 18%, transparent);
    }

    :host([variant='outline']) .button:hover {
      --_border: var(--_tone);
    }

    :host([variant='link']) .button {
      min-block-size: auto;
      padding-inline: 0;
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }

    :host([variant='link']) .button:hover {
      --_bg: transparent;
      --_border: transparent;

      text-decoration-thickness: 2px;
    }

    /* Sizes */
    :host([size='sm']) .button {
      --_height: var(--und-button-height-sm, 2rem);

      padding-inline: var(--und-button-padding-inline-sm, 0.75rem);
      font-size: var(--und-button-font-size-sm, 0.875rem);
    }

    :host([size='lg']) .button {
      --_height: var(--und-button-height-lg, 3rem);

      padding-inline: var(--und-button-padding-inline-lg, 1.25rem);
      font-size: var(--und-button-font-size-lg, 1.125rem);
    }

    /* States */
    .button:disabled,
    .button[aria-disabled='true'] {
      cursor: not-allowed;
    }

    .button:disabled {
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .button[aria-busy='true'] {
      cursor: progress;
    }

    .spinner {
      inline-size: 1em;
      block-size: 1em;
      border: 2px solid currentcolor;
      border-inline-end-color: transparent;
      border-radius: 50%;
      animation: und-button-spin var(--und-duration-spin, 800ms) linear infinite;
    }

    @keyframes und-button-spin {
      to {
        transform: rotate(1turn);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .button {
        transition: none;
      }

      .spinner {
        animation-duration: 2400ms;
      }
    }

    @media (pointer: coarse) {
      .button {
        min-block-size: max(var(--_height), var(--und-target-min-coarse, 44px));
      }
    }

    @media (forced-colors: active) {
      .button {
        border-color: ButtonText;
      }

      .button:focus-visible {
        outline-color: Highlight;
      }

      .button:disabled {
        border-color: GrayText;
        color: GrayText;
        opacity: 1;
      }
    }
  }
`;
