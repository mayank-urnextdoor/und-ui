// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/list-input.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (list-input.css). */
export const listInputStyles = css`
  @layer und.components {
    .und-list-input {
      --_actions: var(--und-size-element-md, 2rem);
      --_handle-room: 1.25rem;
    }

    .und-list-input--reorderable {
      --_actions: calc(
        var(--und-size-element-md, 2rem) + var(--und-space-1, 0.25rem) + var(--_handle-room)
      );
    }

    .und-list-input__group {
      display: flex;
      flex-direction: column;
      gap: var(--und-list-input-gap, var(--und-space-2, 0.5rem));
      min-inline-size: 0;
    }

    .und-list-input__list {
      display: flex;
      flex-direction: column;
      gap: var(--und-list-input-gap, var(--und-space-2, 0.5rem));
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .und-list-input__list[hidden],
    .und-list-input__add-row[hidden],
    .und-list-input__empty[hidden],
    .und-list-input__hint {
      display: none;
    }

    .und-list-input__item {
      position: relative;
      display: flex;
      flex-direction: column;
      min-inline-size: 0;
    }

    .und-list-input__item--dragging {
      opacity: 0.6;
    }

    /* Fields, then Remove (and the reorder handle) in a fixed track at the end. */
    .und-list-input__row,
    .und-list-input__add-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) var(--_actions);
      gap: 0 var(--und-space-1, 0.25rem);
      align-items: end;
      min-inline-size: 0;
    }

    .und-list-input__fields {
      display: grid;
      grid-template-columns: var(--_columns, minmax(0, 1fr));
      gap: var(--und-space-1, 0.25rem);
      align-items: end;
      min-inline-size: 0;
    }

    .und-list-input__cell {
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
      min-inline-size: 0;
    }

    /* Column headers show once, above the first record. */
    .und-list-input__header {
      color: var(--und-fg-default, #000);
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: var(--und-field-label-lh, 1.4286);
    }

    .und-list-input__item:not(.und-list-input__item--first) .und-list-input__header {
      display: none;
    }

    /* A record's controls are named by the column header (and the record number):
     their own label and description stay for assistive technology only. */
    .und-list-input__cell :is(.und-field__label, .und-field__description, .und-field__label-row) {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .und-list-input__actions {
      display: flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
      block-size: var(--und-size-element-md, 2rem);
    }

    /* Remove and the handle reveal on hover or keyboard focus; touch keeps them shown. */
    .und-list-input__actions > * {
      opacity: 0;
      transition: opacity var(--und-duration-fast, 175ms) ease;
    }

    .und-list-input__item:is(:hover, :focus-within) .und-list-input__actions > * {
      opacity: 1;
    }

    @media (hover: none) {
      .und-list-input__actions > * {
        opacity: 1;
      }
    }

    .und-list-input__handle {
      display: inline-grid;
      place-items: center;
      inline-size: 1rem;
      block-size: 1rem;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-sm, 0.25rem);
      background: transparent;
      color: var(--und-icon-muted, #6a6a6a);
      cursor: grab;
      touch-action: none;
    }

    .und-list-input__handle[hidden] {
      display: none;
    }

    .und-list-input__handle:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: 1px;
    }

    .und-list-input__handle svg,
    .und-list-input__remove svg {
      inline-size: 1rem;
      block-size: 1rem;
      fill: none;
      stroke: currentcolor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .und-list-input__add {
      grid-column: 1;
      inline-size: 100%;
    }

    /* A record's status sits under its fields. */
    .und-list-input__item > .und-field__error {
      margin-inline-end: calc(var(--_actions) + var(--und-space-1, 0.25rem));
    }

    .und-list-input__group > .und-field__error {
      margin-block-start: 0;
    }

    .und-list-input__empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-block-size: 4.5rem;
      padding: var(--und-space-4, 1rem);
      box-sizing: border-box;
      text-align: center;
    }

    .und-list-input__empty-title,
    .und-list-input__empty-text {
      margin: 0;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-field-label-lh, 1.4286);
    }

    .und-list-input__empty-title {
      color: var(--und-fg-default, #000);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .und-list-input__empty-text {
      color: var(--und-fg-muted, #474747);
    }

    @media (prefers-reduced-motion: reduce) {
      .und-list-input__actions > * {
        transition: none;
      }
    }

    @media (pointer: coarse) {
      .und-list-input__handle {
        inline-size: var(--und-target-min, 24px);
        block-size: var(--und-target-min, 24px);
      }
    }
  }
`;
