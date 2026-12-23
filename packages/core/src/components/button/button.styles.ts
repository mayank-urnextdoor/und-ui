/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-button`. Colors read the semantic tokens (accent,
 * status, bg and fg roles) with literal fallbacks (the Ujala light values),
 * so the component works before
 * `@und-ui/tokens` is loaded. `@und-ui/css` (`.und-button`) reads the same
 * properties; a test keeps the two property lists in sync.
 *
 * Internals: every tone fills the `--_t-*` slots; the button hook properties
 * override them; variants then pick which slot paints the background, text
 * and border.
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
      --_t-solid: var(--und-accent-solid, #504bf2);
      --_t-solid-hover: var(--und-accent-solid-hover, #473de4);
      --_t-on: var(--und-fg-on-accent, #fff);
      --_t-text: var(--und-accent-fg, #4b4dd5);
      --_t-subtle: var(--und-accent-bg, #eff2fe);
      --_t-subtle-hover: var(--und-accent-bg-hover, #e5eafc);
      --_t-border: var(--und-accent-border, #bcc7f9);
      --_solid: var(--und-button-tone, var(--_t-solid));
      --_solid-hover: var(--und-button-tone-hover, var(--_t-solid-hover));
      --_on: var(--und-button-on-tone, var(--_t-on));
      --_text: var(--und-button-tone-text, var(--_t-text));
      --_subtle: var(--und-button-tone-subtle, var(--_t-subtle));
      --_subtle-hover: var(--und-button-tone-subtle-hover, var(--_t-subtle-hover));
      --_tone-border: var(--und-button-tone-border, var(--_t-border));
      --_n-bg: var(--und-bg-muted, #f1f2f6);
      --_n-fg: var(--und-fg-default, #23252c);
      --_bg: var(--_n-bg);
      --_bg-hover: var(--und-bg-muted-hover, #e9eaef);
      --_fg: var(--_n-fg);
      --_border: transparent;
      --_bw: 0;
      --_ghost: var(--und-button-tone-text, var(--und-fg-default, #000));
      --_ghost-hover: var(--und-bg-hover, #0000000d);
      --_height: var(--und-button-height, var(--und-size-element-md, 2rem));
      /* Icon size by button size (Astryx): 16px for sm and md, 20px for lg. */
      --_icon: var(--und-button-icon-size, 1rem);

      position: relative;
      box-sizing: border-box;
      display: inline-flex;
      flex: 1 1 auto;
      gap: var(--und-button-gap, var(--und-space-2, 0.5rem));
      align-items: center;
      justify-content: center;
      min-block-size: var(--_height);
      min-inline-size: var(--und-size-target-fine, 24px);
      margin: 0;
      padding-block: 0;
      padding-inline: var(--und-button-padding-inline, 0.75rem);
      border: var(--_bw) solid var(--_border);
      border-inline-start-width: var(--und-button-divider-inline, var(--_bw));
      border-block-start-width: var(--und-button-divider-block, var(--_bw));
      border-inline-start-color: var(--und-button-divider-color, var(--_border));
      border-block-start-color: var(--und-button-divider-color, var(--_border));
      border-radius: var(
        --und-button-radius,
        var(--und-radius-element, var(--und-shape-control, 0.5rem))
      );
      background-color: var(--_bg);
      color: var(--_fg);
      font: inherit;
      font-size: var(--und-button-font-size, 0.875rem);
      font-weight: var(--und-button-font-weight, var(--und-font-weight-medium, 500));
      line-height: 1.4286;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color var(--und-motion-hover, 125ms) var(--und-motion-ease-enter, ease),
        border-color var(--und-motion-hover, 125ms) var(--und-motion-ease-enter, ease),
        color var(--und-motion-hover, 125ms) var(--und-motion-ease-enter, ease),
        opacity var(--und-motion-hover, 125ms) var(--und-motion-ease-enter, ease),
        transform var(--und-motion-hover, 125ms) var(--und-motion-ease-enter, ease);
    }

    .button:not(:where(:disabled, [aria-disabled='true'])):hover {
      background-color: var(--_bg-hover);
    }

    /* Press layer (Astryx): the pressed overlay paints on a mouse :active (fine pointer) and on the
       touch controller's data-und-press (coarse pointer, where :active also fires on scroll). */
    .button::after {
      content: '';
      position: absolute;
      inset: calc(var(--_bw) * -1);
      border-radius: inherit;
      background: var(
        --und-overlay-pressed,
        color-mix(in srgb, var(--und-fg-default, #23252c) 12%, transparent)
      );
      opacity: 0;
      pointer-events: none;
      transition: opacity var(--und-motion-hover-out, 175ms) var(--und-motion-ease-exit, ease);
    }

    @media (pointer: fine) {
      .button:not(:where(:disabled, [aria-disabled='true'])):active {
        transform: scale(var(--und-motion-press-scale, 0.98));
      }

      .button:not(:where(:disabled, [aria-disabled='true'])):active::after {
        opacity: 1;
        transition: none;
      }
    }

    @media (pointer: coarse) {
      .button[data-und-press='on']::after {
        opacity: 1;
        transition: none;
      }
    }

    .button:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    /* Tones (primary is the default above) */
    :host([tone='neutral']) .button {
      --_t-solid: var(--und-bg-inverse, #23252c);
      --_t-solid-hover: color-mix(
        in oklab,
        var(--und-bg-inverse, #23252c) 85%,
        var(--und-bg-canvas, #fcfdfe)
      );
      --_t-on: var(--und-fg-inverse, #fcfdfe);
      --_t-text: var(--und-fg-default, #23252c);
      --_t-subtle: var(--und-bg-muted, #f1f2f6);
      --_t-subtle-hover: var(--und-bg-muted-hover, #e9eaef);
      --_t-border: var(--und-border-default, #c8c9d1);
      --_ghost: var(--_text);
      --_ghost-hover: var(--_subtle-hover);
    }

    :host([tone='danger']) .button {
      --_t-solid: var(--und-status-danger-solid, #dd1d2c);
      --_t-solid-hover: var(--und-status-danger-solid-hover, #cd0221);
      --_t-on: var(--und-status-danger-on-solid, #fff);
      --_t-text: var(--und-status-danger-fg, #b81e27);
      --_t-subtle: var(--und-status-danger-bg, #fdefed);
      --_t-subtle-hover: var(--und-status-danger-bg-hover, #fae5e2);
      --_t-border: var(--und-status-danger-border, #f2bab4);
      --_ghost: var(--_text);
      --_ghost-hover: var(--_subtle-hover);
    }

    :host([tone='success']) .button {
      --_t-solid: var(--und-status-success-solid, #018241);
      --_t-solid-hover: var(--und-status-success-solid-hover, #037439);
      --_t-on: var(--und-status-success-on-solid, #fff);
      --_t-text: var(--und-status-success-fg, #03793c);
      --_t-subtle: var(--und-status-success-bg, #edf5ef);
      --_t-subtle-hover: var(--und-status-success-bg-hover, #e2eee5);
      --_t-border: var(--und-status-success-border, #b4d3bb);
      --_ghost: var(--_text);
      --_ghost-hover: var(--_subtle-hover);
    }

    :host([tone='warning']) .button {
      --_t-solid: var(--und-status-warning-solid, #f9b306);
      --_t-solid-hover: var(--und-status-warning-solid-hover, #e9a703);
      --_t-on: var(--und-status-warning-on-solid, #332201);
      --_t-text: var(--und-status-warning-fg, #835d02);
      --_t-subtle: var(--und-status-warning-bg, #f7f2ea);
      --_t-subtle-hover: var(--und-status-warning-bg-hover, #f1e9dd);
      --_t-border: var(--und-status-warning-border, #dcc7a5);
      --_ghost: var(--_text);
      --_ghost-hover: var(--_subtle-hover);
    }

    /* Disabled (native or disabled-focusable): the variant at half opacity (Astryx);
       loading keeps full strength. */
    .button:disabled,
    .button[aria-disabled='true']:not([aria-busy='true']) {
      --_bg-hover: var(--_bg);
      --_ghost-hover: transparent;

      opacity: 0.5;
      cursor: default;
    }

    /* Variants (secondary is the default above) */
    :host([variant='soft']) .button {
      --_bg: var(--_subtle);
      --_bg-hover: var(--_subtle-hover);
      --_fg: var(--_text);
      --_border: transparent;
    }

    :host([variant='outline']) .button {
      --_bg: transparent;
      --_bg-hover: var(--_subtle);
      --_fg: var(--_text);
      --_bw: var(--und-border-width-thin, 1px);
      --_border: var(--_tone-border);
    }

    /* Astryx secondary is the default above; solid/primary and destructive fill with the tone. */
    :host([variant='solid']) .button,
    :host([variant='primary']) .button {
      --_bg: var(--_solid);
      --_bg-hover: var(--_solid-hover);
      --_fg: var(--_on);
      --und-button-divider-color: var(--_on);
      --_border: transparent;
    }

    /* Astryx destructive: soft danger fill with strong danger text, whatever the tone attribute. */
    :host([variant='destructive']) .button {
      --_bg: var(--und-button-tone-subtle, var(--und-status-danger-bg, #ffc4be));
      --_bg-hover: var(--und-button-tone-subtle-hover, var(--und-status-danger-bg-hover, #f2bab4));
      --_fg: var(--und-button-tone-text, var(--und-status-danger-fg-strong, #76000c));
    }

    :host([variant='ghost']) .button,
    :host([variant='link']) .button {
      --_bg: transparent;
      --_bg-hover: var(--_ghost-hover);
      --_fg: var(--_ghost);
      --_border: transparent;
    }

    :host([variant='link']) .button {
      --_fg: var(--_text);
      --_bg-hover: transparent;

      min-block-size: var(--und-size-target-fine, 24px);
      padding-inline: 0;
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }

    :host([variant='link']) .button:hover {
      text-decoration-thickness: 2px;
    }

    /* Toggle buttons: pressed takes the soft pressed fill, default ink and a semibold label
       (a non-color cue). :host raises specificity above the variant rules. */
    :host .button[aria-pressed='true'] {
      --_bg: var(--und-bg-pressed, color-mix(in srgb, currentcolor 12%, transparent));
      --_bg-hover: var(--und-bg-pressed, color-mix(in srgb, currentcolor 12%, transparent));
      --_fg: var(--und-fg-default, #1c2024);

      font-weight: var(--und-font-weight-semibold, 600);
    }

    /* Elevation (floating buttons) */
    :host([elevation='low']) .button {
      box-shadow: var(--und-shadow-1, 0 2px 4px #0000000d, 0 4px 8px #0000001a);
    }

    :host([elevation='med']) .button {
      box-shadow: var(--und-shadow-2, 0 2px 4px #0000000d, 0 4px 12px #0000001a);
    }

    :host([elevation='high']) .button {
      box-shadow: var(--und-shadow-3, 0 4px 6px #0000001a, 0 12px 24px #00000026);
    }

    /* Sizes */
    :host([size='sm']) .button {
      --_height: var(--und-button-height-sm, var(--und-size-element-sm, 1.75rem));

      padding-inline: var(--und-button-padding-inline-sm, 0.75rem);
      font-size: var(--und-button-font-size-sm, 0.875rem);
    }

    :host([size='lg']) .button {
      --_height: var(--und-button-height-lg, var(--und-size-element-lg, 2.25rem));
      --_icon: var(--und-button-icon-size-lg, 1.25rem);

      padding-inline: var(--und-button-padding-inline-lg, 0.75rem);
      font-size: var(--und-button-font-size-lg, 0.875rem);
    }

    /* Slotted icons take the icon size of the button size; they take no pointer
       events, so a press on the glyph targets the button. */
    ::slotted(und-icon) {
      --und-icon-size: var(--_icon);

      pointer-events: none;
    }

    ::slotted(svg) {
      flex: none;
      inline-size: var(--_icon);
      block-size: var(--_icon);
      pointer-events: none;
    }

    /* A trigger whose menu or popover is open keeps the pressed fill (Astryx darkens it). */
    .button[aria-expanded='true']::after {
      opacity: 1;
    }

    /* Icon-only (Astryx isIconOnly): square, no inline padding. */
    :host([icon-only]) .button {
      inline-size: var(--_height);
      padding-inline: 0;
      line-height: 1;
    }

    .button[aria-busy='true'] {
      cursor: default;
    }

    /* Loading (Astryx): the content keeps its space and its accessible name but is not
       painted; a small ring spinner in the button's text color sits over the middle. */
    .content {
      display: contents;
    }

    .button[aria-busy='true'] .content {
      color: transparent;
    }

    .button[aria-busy='true'] ::slotted(*) {
      opacity: 0;
    }

    .spinner {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      pointer-events: none;
    }

    .spinner svg {
      inline-size: 14px;
      block-size: 14px;
      overflow: visible;
      animation: und-button-spin var(--und-motion-spinner, 800ms) linear infinite;
    }

    .spinner circle {
      fill: none;
      stroke: var(--_fg);
      stroke-width: 2px;
      stroke-linecap: round;
    }

    .spinner .track {
      opacity: 0.3;
    }

    .spinner .arc {
      transform: rotate(-90deg);
      transform-origin: center;
      transform-box: fill-box;
      stroke-dasharray: 11.781 19.635;
    }

    @keyframes und-button-spin {
      to {
        transform: rotate(1turn);
      }
    }

    @keyframes und-button-pulse {
      50% {
        opacity: 0.35;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .button {
        transition: none;
      }

      .button:not(:where(:disabled, [aria-disabled='true'])):active {
        transform: none;
      }

      .button::after {
        transition: none;
      }

      /* No rotation: a slow opacity pulse still shows that work is going on. */
      .spinner svg {
        animation: und-button-pulse var(--und-motion-spinner, 1600ms) ease-in-out infinite;
      }
    }

    @media (pointer: coarse) {
      .button {
        min-block-size: max(var(--_height), var(--und-size-target-touch, 44px));
      }
    }

    @media (forced-colors: active) {
      .button::after {
        display: none;
      }

      .button {
        border-color: ButtonText;
      }

      .button:focus-visible {
        outline-color: Highlight;
      }

      /* Solid fill: opt out of the forced-colors text backplate, which paints
         Canvas behind HighlightText and hides the label. */
      :host(:is([variant='solid'], [variant='primary'], [variant='destructive']))
        .button:not(
          :disabled,
          [aria-disabled='true']:not([aria-busy='true']),
          [aria-pressed='true']
        ) {
        forced-color-adjust: none;
        border-color: ButtonText;
        background-color: ButtonText;
        color: ButtonFace;
      }

      .button:disabled,
      .button[aria-disabled='true']:not([aria-busy='true']) {
        border-color: GrayText;
        color: GrayText;
      }

      .button[aria-pressed='true'],
      .button[aria-pressed='true']:hover {
        forced-color-adjust: none;
        border-color: Highlight;
        background-color: Highlight;
        color: HighlightText;
      }
    }
  }
`;
