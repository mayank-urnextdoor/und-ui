// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/segmented-control.css, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to `@und-ui/css` (segmented-control.css). */
export const segmentedControlStyles = css`
  /*
 * .und-segmented-control: the CSS-only twin of <und-segmented-control> and
 * <und-segmented-control-item>. Native radios (one tab stop, arrow keys
 * natively) inside a radiogroup. The selected segment gets a raised surface.
 *
 *   <div class="und-segmented-control" role="radiogroup" aria-label="View">
 *     <div class="und-segmented-item">
 *       <span class="und-segmented-item__control">
 *         <input class="und-segmented-item__input" type="radio" id="v1" name="view" value="list" checked />
 *       </span>
 *       <label class="und-segmented-item__label" for="v1">List</label>
 *     </div>
 *   </div>
 *
 * The component adds a sliding indicator behind the segments and sets
 * data-und-indicator on the group, which then paints the selected surface itself.
 */
  @layer und.components {
    .und-segmented-control {
      --_radius: var(--und-segmented-control-radius, var(--und-shape-control, 0.375rem));
      --_inset: var(--und-segmented-control-inset, 0.25rem);

      position: relative;
      box-sizing: border-box;
      display: inline-flex;
      max-inline-size: 100%;
      gap: var(--und-segmented-control-gap, 0.125rem);
      padding: var(--_inset);
      border: 0;
      border-radius: var(--_radius);
      background: var(--und-bg-muted, #f1f2f6);
      color: var(--und-fg-default, #23252c);
    }

    .und-segmented-item {
      position: relative;
      display: flex;
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .und-segmented-item__control {
      position: absolute;
      inset: 0;
      display: block;
    }

    /* The native radio covers its segment, so the click and touch target are the whole segment. */
    .und-segmented-item__input {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      margin: 0;
      opacity: 0;
      cursor: pointer;
      appearance: none;
    }

    .und-segmented-item__label {
      box-sizing: border-box;
      display: inline-flex;
      flex: 1 1 auto;
      align-items: center;
      justify-content: center;
      min-block-size: calc(var(--und-segmented-control-height, 2rem) - 2 * var(--_inset));
      padding-inline: var(--und-segmented-control-padding-inline, var(--und-space-3, 0.75rem));
      border-radius: max(0px, calc(var(--_radius) - var(--_inset)));
      gap: var(--und-space-1, 0.25rem);
      color: var(--und-fg-muted, #474747);
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-font-weight-regular, 400);
      line-height: var(--und-text-label-md-lh, 1.4286);
      white-space: nowrap;
      text-align: center;
      pointer-events: none;
      transition-duration: var(--und-duration-fast, 125ms);
      transition-property: color, background-color, box-shadow;
      transition-timing-function: var(--und-ease-enter, ease);
    }

    /* Icon before the text (slot="icon"); icon-only with label-hidden. */
    .und-segmented-item__icon {
      --und-icon-size: 1rem;

      display: inline-flex;
      order: -1;
    }

    /* Small: 20px segments, 12px text, 14px icons. */
    :is(.und-segmented-control--sm, und-segmented-control[size='sm']) {
      --und-segmented-control-height: 1.75rem;
      --und-segmented-control-padding-inline: var(--und-space-2, 0.5rem);
    }

    :is(.und-segmented-control--sm, und-segmented-control[size='sm']) .und-segmented-item__label {
      font-size: var(--und-text-caption-size, 0.75rem);
    }

    :is(.und-segmented-control--sm, und-segmented-control[size='sm']) .und-segmented-item__icon {
      --und-icon-size: 0.875rem;
    }

    /* After the size rules, and specific enough (0,3,0) to beat the sm label size (0,2,1). */
    .und-segmented-item.und-segmented-item--label-hidden .und-segmented-item__label {
      gap: 0;
      font-size: 0;
    }

    /* Fill: segments share the control's width. */
    .und-segmented-control--fill {
      display: flex;
    }

    .und-segmented-control--fill > .und-segmented-item {
      flex: 1 1 0;
    }

    @media (hover: hover) and (forced-colors: none) {
      .und-segmented-item:hover:not(:has(.und-segmented-item__input:disabled))
        .und-segmented-item__label {
        color: var(--und-fg-default, #23252c);
      }
    }

    .und-segmented-item:has(.und-segmented-item__input:checked) .und-segmented-item__label {
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #23252c);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .und-segmented-item:has(.und-segmented-item__input:focus-visible) .und-segmented-item__label {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    [data-und-indicator]
      .und-segmented-item:has(.und-segmented-item__input:checked)
      .und-segmented-item__label {
      background: transparent;
      box-shadow: none;
    }

    .und-segmented-item:has(.und-segmented-item__input:disabled) {
      opacity: 0.5;
    }

    .und-segmented-item:has(.und-segmented-item__input:disabled) .und-segmented-item__input {
      cursor: not-allowed;
    }

    .und-segmented-item .und-field__description {
      display: none;
    }

    @media (pointer: coarse) {
      .und-segmented-item__label {
        min-block-size: max(var(--und-target-min-coarse, 44px), 1lh);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .und-segmented-item__label {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .und-segmented-control {
        border-color: CanvasText;
      }

      .und-segmented-item:has(.und-segmented-item__input:checked) .und-segmented-item__label {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
        outline-offset: calc(-1 * var(--und-border-width-thick, 2px));
        background: Canvas;
        box-shadow: none;
        color: CanvasText;
        forced-color-adjust: none;
      }

      .und-segmented-item:has(.und-segmented-item__input:focus-visible) .und-segmented-item__label {
        outline-offset: var(--und-focus-offset, 2px);
      }

      .und-segmented-item:has(.und-segmented-item__input:disabled) {
        opacity: 1;
        color: GrayText;
      }
    }
  }

  /* Before upgrade: reserve the control height so nothing shifts. */
  @layer und.base {
    und-segmented-control:not(:defined) {
      display: block;
      min-block-size: 2rem;
    }
  }
`;
