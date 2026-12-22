// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/file-input.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (file-input.css). */
export const fileInputStyles = css`
  /*
 * .und-file-input: the CSS-only twin of <und-file-input>. One 32px row (Astryx
 * "input" mode): an upload icon and a prompt. A native <input type="file">
 * covers the row invisibly, so a click opens the picker and the input stays
 * the keyboard and screen reader control. Dropping needs the component (or a
 * few lines of script); without JS the row is simply a styled input.
 *
 *   <div class="und-field">
 *     <label class="und-field__label" for="cv">CV</label>
 *     <p class="und-field__description" id="cv-hint">PDF, up to 2 MB.</p>
 *     <div class="und-file-input">
 *       <input class="und-file-input__input" type="file" id="cv" name="cv" accept=".pdf" aria-describedby="cv-hint" />
 *       <svg class="und-file-input__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">...</svg>
 *       <p class="und-file-input__prompt">Drag a file here or click to browse</p>
 *     </div>
 *     <ul class="und-file-input__list">
 *       <li class="und-file-input__item">
 *         <span class="und-file-input__name">cv.pdf</span>
 *         <span class="und-file-input__size">120 KB</span>
 *         <button class="und-file-input__remove" type="button" aria-label="Remove cv.pdf">Remove</button>
 *       </li>
 *     </ul>
 *   </div>
 *
 * Modifier: .und-file-input--dragging (a file is over the zone).
 */
  @layer und.components {
    .und-file-input {
      position: relative;
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-block-size: var(--und-size-element-md, 2rem);
      padding: var(--und-file-input-padding-block, var(--und-space-1, 0.25rem))
        var(--und-file-input-padding-inline, var(--und-space-2, 0.5rem));
      border: var(--und-border-width, 1px) solid var(--und-border-control, #898c96);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      cursor: pointer;
      transition-duration: var(--und-duration-fast, 125ms);
      transition-property: border-color, box-shadow, background-color;
      transition-timing-function: var(--und-ease-enter, ease);
    }

    @media (hover: hover) and (forced-colors: none) {
      .und-file-input:hover:not(:has(.und-file-input__input:disabled)) {
        box-shadow: inset 0 0 0 2px
          color-mix(in srgb, var(--und-accent-solid, #504bf2) 20%, transparent);
      }
    }

    .und-file-input:focus-within {
      border-color: var(--und-accent-solid, #504bf2);
    }

    .und-file-input--dragging {
      border-color: var(--und-accent-solid, #504bf2);
      background: var(--und-accent-bg, #eff2fe);
    }

    .und-file-input:has(.und-file-input__input:focus-visible) {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .und-file-input:has(.und-file-input__input[aria-invalid='true']) {
      border-color: var(--und-status-danger-border, #c0262c);
    }

    .und-file-input:has(.und-file-input__input:disabled) {
      background: var(--und-bg-muted, #f1f2f6);
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .und-file-input__input {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }

    .und-file-input__input:focus-visible {
      outline: 2px solid transparent;
    }

    .und-file-input__input:disabled,
    .und-file-input__input:disabled::file-selector-button {
      cursor: not-allowed;
    }

    .und-file-input__icon {
      flex: none;
      inline-size: var(--und-size-icon-sm, 1rem);
      block-size: var(--und-size-icon-sm, 1rem);
      fill: none;
      stroke: var(--und-icon-muted, var(--und-fg-muted, #62646e));
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      pointer-events: none;
    }

    .und-file-input__prompt {
      min-inline-size: 0;
      margin: 0;
      color: var(--und-fg-muted, #62646e);
      overflow-wrap: anywhere;
      pointer-events: none;
    }

    .und-file-input__list {
      flex: 1 1 100%;
      display: flex;
      flex-direction: column;
      gap: var(--und-space-1, 0.25rem);
      margin: var(--und-space-2, 0.5rem) 0 0;
      padding: 0;
      list-style: none;
    }

    .und-file-input__list:empty {
      display: none;
    }

    .und-file-input__item {
      display: flex;
      gap: var(--und-gap-inline-sm, 0.5rem);
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      padding-inline: var(--und-space-3, 0.75rem) var(--und-space-1, 0.25rem);
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d6d8dd);
      border-radius: var(--und-shape-control, 0.375rem);
      background: var(--und-bg-surface, #fff);
      font-size: var(--und-text-body-md-size, 1rem);
    }

    .und-file-input__name {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }

    .und-file-input__size {
      flex: none;
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-variant-numeric: tabular-nums;
    }

    .und-file-input__remove {
      flex: none;
      box-sizing: border-box;
      min-block-size: max(var(--und-target-min, 24px), 1lh);
      min-inline-size: var(--und-target-min, 24px);
      padding-inline: var(--und-space-2, 0.5rem);
      border: 0;
      border-radius: var(--und-shape-control, 0.375rem);
      background: transparent;
      color: var(--und-accent-fg, #3f3ac0);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-weight: var(--und-font-weight-medium, 500);
      cursor: pointer;
    }

    .und-file-input__remove:hover {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .und-file-input__remove:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: calc(-1 * var(--und-focus-width, 2px));
    }

    @media (pointer: coarse) {
      .und-file-input__remove {
        min-block-size: var(--und-target-min-coarse, 44px);
        min-inline-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-file-input {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-file-input,
      .und-file-input__item {
        border-color: CanvasText;
      }

      .und-file-input--dragging {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
      }

      .und-file-input:has(.und-file-input__input:focus-visible) {
        outline-color: Highlight;
      }

      .und-file-input:has(.und-file-input__input:disabled) {
        border-color: GrayText;
        opacity: 1;
      }

      .und-file-input__remove {
        color: LinkText;
      }
    }
  }

  /* Before upgrade: reserve the label + zone height so nothing shifts. */
  @layer und.base {
    und-file-input:not(:defined) {
      display: block;
      min-block-size: calc(1.4 * 0.875rem + 0.375rem + 6rem);
    }
  }
`;
