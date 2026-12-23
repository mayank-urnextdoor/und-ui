/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Bottom sheet layer on top of the dialog and drawer styles: container-radius
 * top corners, hairlines on the top and side edges, the high shadow, a 24px
 * drag zone with a 36x4px pill handle, and the settle transition after a
 * drag. Reduced motion removes the settle animation (the sheet jumps to its snap point).
 */
export const bottomSheetStyles = css`
  @layer und.components {
    .dialog {
      --_settle: var(--und-bottom-sheet-settle, 220ms);
    }

    :host([placement='bottom']) .dialog {
      max-inline-size: min(100%, var(--und-bottom-sheet-max-width, 40rem));
      margin-inline: auto;
      border-inline: var(--_edge);
      border-start-start-radius: var(--und-bottom-sheet-radius, var(--und-radius-container, 12px));
      border-start-end-radius: var(--und-bottom-sheet-radius, var(--und-radius-container, 12px));
    }

    /* Capped (62% of the viewport) is the default height budget (Astryx). */
    :host([placement='bottom']:not([height])) .dialog,
    :host([height='capped']) .dialog {
      --_size: var(--und-drawer-size, 62dvh);
    }

    :host([height='tall']) .dialog {
      --_size: var(--und-drawer-size, 92dvh);
    }

    :host([height='hug']) .dialog {
      block-size: fit-content;
      max-block-size: min(var(--und-drawer-size, 92dvh), 100dvh);
    }

    .dialog.settling {
      transition:
        transform var(--_enter) var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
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
      min-block-size: var(--und-space-6, 1.5rem);
      touch-action: none;
      cursor: grab;
    }

    .dialog.dragging .grab {
      cursor: grabbing;
    }

    .header {
      padding-block-start: calc(var(--und-space-4, 1rem) - 2px);
      touch-action: none;
    }

    /* A hidden label leaves the content under the 24px grab zone, the sheet's
       block-start inset (Astryx: never less than the grab bar). */
    :host([label-hidden]) .body {
      padding-block-start: 0;
    }

    .handle {
      inline-size: 2.25rem;
      block-size: var(--und-space-1, 0.25rem);
      border-radius: var(--und-radius-full, 9999px);
      background: var(--und-border-strong, #8b90a0);
    }

    /* With several snap points the grab zone stays 24px tall as in Astryx; a
       taller hit area (the coarse target size) extends over the content edge. */
    .grab[role='slider'] {
      position: relative;
      z-index: 1;
      cursor: ns-resize;
    }

    .grab[role='slider']::before {
      position: absolute;
      inset-inline: 0;
      inset-block-start: 0;
      block-size: var(--und-target-min-coarse, 44px);
      content: '';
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
