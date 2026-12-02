import { css } from 'lit';

/**
 * Bottom sheet layer on top of the dialog and drawer styles: rounded top
 * corners, a drag handle zone, and the settle transition after a drag. Reduced
 * motion removes the settle animation (the sheet jumps to its snap point).
 */
export const bottomSheetStyles = css`
  @layer und.components {
    .dialog {
      --_settle: var(--und-motion-sheet-settle, 220ms);
    }

    :host([placement='bottom']) .dialog {
      max-inline-size: min(100%, var(--und-bottom-sheet-max-width, 40rem));
      margin-inline: auto;
      border-start-start-radius: var(--und-bottom-sheet-radius, var(--und-shape-dialog, 1rem));
      border-start-end-radius: var(--und-bottom-sheet-radius, var(--und-shape-dialog, 1rem));
    }

    .dialog.settling {
      transition:
        opacity var(--_enter) linear,
        transform var(--_enter) var(--und-spring-gentle, cubic-bezier(0.22, 1, 0.36, 1)),
        block-size var(--_settle) var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    .dialog.dragging {
      transition: none;
      user-select: none;
    }

    .grab {
      display: grid;
      flex: none;
      place-items: center;
      min-block-size: 1.5rem;
      touch-action: none;
      cursor: grab;
    }

    .dialog.dragging .grab {
      cursor: grabbing;
    }

    .header {
      touch-action: none;
    }

    .handle {
      inline-size: 2.5rem;
      block-size: 0.25rem;
      border-radius: 0.125rem;
      background: var(--und-border-strong, #8b90a0);
    }

    .grab[role='slider'] {
      min-block-size: var(--und-target-min-coarse, 44px);
      cursor: ns-resize;
    }

    .grab[role='slider']:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    @media (prefers-reduced-motion: reduce) {
      .dialog.settling {
        --_settle: 0ms;
      }
    }

    @media (forced-colors: active) {
      .handle {
        background: CanvasText;
      }

      .grab[role='slider']:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
