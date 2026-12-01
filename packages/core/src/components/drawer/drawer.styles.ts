import { css } from 'lit';

/**
 * Drawer layer on top of the dialog styles. Placement uses logical insets, so
 * `start` and `end` follow the writing direction (RTL included). It slides in
 * with the `spring.gentle` curve and leaves at `motion.sheet-exit`; reduced
 * motion removes the slide.
 */
export const drawerStyles = css`
  @layer und.components {
    .dialog {
      --_enter: var(--und-spring-gentle-duration, 882ms);
      --_exit: var(--und-motion-sheet-exit, 287ms);
      --_size: var(--und-drawer-size, 24rem);
      --_dir: 1;
      --_from: translateX(calc(100% * var(--_dir) * var(--_spatial)));

      inline-size: min(var(--_size), 100vw);
      max-inline-size: 100vw;
      block-size: 100dvh;
      max-block-size: 100dvh;
      margin: 0;
      margin-inline-start: auto;
      border-block: 0;
      border-inline-end: 0;
      border-radius: 0;
      transition:
        opacity var(--_enter) linear,
        transform var(--_enter) var(--und-spring-gentle, cubic-bezier(0.22, 1, 0.36, 1));
    }

    :host(:dir(rtl)) .dialog {
      --_dir: -1;
    }

    .dialog:not([open]) {
      transform: var(--_from);
    }

    @starting-style {
      .dialog[open] {
        transform: var(--_from);
      }
    }

    :host([placement='start']) .dialog {
      --_dir: -1;

      margin-inline: 0 auto;
      border-inline-start: 0;
      border-inline-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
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
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-block-end: 0;
    }

    :host([placement='top']) .dialog {
      --_ydir: -1;

      margin-block: 0 auto;
      border-block-start: 0;
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
    }

    :host([size='sm']) .dialog {
      --_size: var(--und-drawer-size, 18rem);
    }

    :host([size='lg']) .dialog {
      --_size: var(--und-drawer-size, 36rem);
    }

    :host([size='full']) .dialog {
      --_size: 100dvh;

      inline-size: 100%;
      max-inline-size: 100%;
    }

    @media (prefers-reduced-motion: reduce) {
      .dialog {
        --_enter: var(--und-motion-crossfade, 0ms);
        --_exit: var(--und-motion-crossfade, 0ms);
      }
    }
  }
`;
