/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Drawer layer on top of the dialog styles. Placement uses logical insets, so
 * `start` and `end` follow the writing direction (RTL included).
 *
 * A full-height panel with square corners, the high shadow and one hairline
 * on the edge that faces the page. It slides in (no fade) over
 * `motion.sheet-enter` on the standard (enter) curve and leaves at
 * `motion.sheet-exit`; reduced motion removes the slide. Default width 400px;
 * on a narrow screen a side drawer always leaves `--und-drawer-reveal` (56px)
 * of the page visible.
 */
export const drawerStyles = css`
  @layer und.components {
    .dialog {
      --_enter: min(var(--und-spring-gentle-duration, 882ms), var(--und-motion-sheet-enter, 410ms));
      --_exit: var(--und-motion-sheet-exit, 287ms);
      --_size: var(--und-drawer-size, 25rem);
      --_edge: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      --_dir: 1;
      --_from: translateX(calc(100% * var(--_dir) * var(--_spatial)));

      inline-size: min(var(--_size), 100vw);
      max-inline-size: 100vw;
      block-size: 100dvh;
      max-block-size: 100dvh;
      margin: 0;
      margin-inline-start: auto;
      border: 0;
      border-inline-start: var(--_edge);
      border-radius: 0;
      transition: transform var(--_enter)
        var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    :host(:dir(rtl)) .dialog {
      --_dir: -1;
    }

    .dialog:not([open]) {
      opacity: 1;
      transform: var(--_from);
    }

    @starting-style {
      .dialog[open] {
        opacity: 1;
        transform: var(--_from);
      }
    }

    .dialog::backdrop {
      transition: opacity var(--_enter) var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    @starting-style {
      .dialog[open]::backdrop {
        opacity: 0;
      }
    }

    :host([placement='start']) .dialog {
      --_dir: -1;

      margin-inline: 0 auto;
      border-inline-start: 0;
      border-inline-end: var(--_edge);
    }

    :host([placement='start']:dir(rtl)) .dialog {
      --_dir: 1;
    }

    :host([placement='top']) .dialog,
    :host([placement='bottom']) .dialog {
      --_size: var(--und-drawer-size, 50dvh);
      --_from: translateY(calc(100% * var(--_ydir, 1) * var(--_spatial)));

      inline-size: 100%;
      max-inline-size: 100%;
      block-size: min(var(--_size), 100dvh);
      margin: 0;
      margin-block-start: auto;
      border-inline: 0;
      border-block-start: var(--_edge);
      border-block-end: 0;
    }

    :host([placement='top']) .dialog {
      --_ydir: -1;

      margin-block: 0 auto;
      border-block-start: 0;
      border-block-end: var(--_edge);
    }

    :host([size='sm']) .dialog {
      --_size: var(--und-drawer-size, 20rem);
    }

    :host([size='lg']) .dialog {
      --_size: var(--und-drawer-size, 40rem);
    }

    :host([size='full']) .dialog {
      --_size: 100dvh;

      inline-size: 100%;
      max-inline-size: 100%;
      border: 0;
    }

    /* Inline preview: a bordered panel in the page flow. */
    :host([inline]) .dialog {
      block-size: auto;
      max-block-size: none;
      border: var(--_edge);
      box-shadow: none;
      transform: none;
    }

    @media (max-width: 40rem) {
      :host(:not([placement='top'], [placement='bottom'], [size='full'])) .dialog {
        inline-size: min(var(--_size), calc(100vw - var(--und-drawer-reveal, 56px)));
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .dialog {
        --_enter: var(--und-motion-crossfade, 0ms);
        --_exit: var(--und-motion-crossfade, 0ms);
      }
    }

    @media (forced-colors: active) {
      .dialog {
        --_edge: 1px solid CanvasText;
      }
    }
  }
`;
