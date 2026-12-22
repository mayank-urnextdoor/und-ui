/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, type PropertyValues, type TemplateResult } from 'lit';
import { dialogStyles } from '../dialog/dialog.styles.js';
import { UndDrawer } from '../drawer/drawer.js';
import { drawerStyles } from '../drawer/drawer.styles.js';
import { bottomSheetStyles } from './bottom-sheet.styles.js';

/** Release speed (px per ms) above which a swipe carries the sheet on. */
const FLICK_SPEED = 0.5;
/** How far (ms of momentum) a flick projects the sheet. */
const MOMENTUM_MS = 120;
/** Below this share of the lowest snap height a released sheet is dismissed. */
const DISMISS_SHARE = 0.6;

interface DragState {
  zone: Element;
  pointerId: number;
  startY: number;
  startSize: number;
  lastY: number;
  lastAt: number;
  speed: number;
}

/** Reads `"0.4, 0.9"` into an ascending list of fractions in (0, 1]. */
function toSnapPoints(value: unknown): number[] {
  const list = Array.isArray(value) ? value : String(value ?? '').split(/[\s,]+/);
  return list
    .map(Number)
    .filter((n) => Number.isFinite(n) && n > 0 && n <= 1)
    .sort((a, b) => a - b);
}

/**
 * A sheet that rises from the bottom edge, the mobile pattern for secondary
 * tasks. It is a drawer fixed to the bottom, so it is a real dialog: modal by
 * default (page inert, scroll locked, focus trapped and returned) or
 * `modal="false"` to leave the page usable behind it.
 *
 * Drag the handle (or the header) to resize between `snap-points` (fractions
 * of the viewport height, for example `0.4, 0.9`), or swipe it down to
 * dismiss. Swiping is a shortcut only: the close button, Escape and, with
 * several snap points, the focusable handle (Up and Down Arrow, Home and End)
 * do the same by keyboard. Reduced motion removes the settle animation.
 * Content scrolling is never turned into a drag. A non-modal sheet that should stay
 * while the user works on the page sets `closedby="closerequest"`, so presses
 * outside it do not dismiss it.
 *
 * @summary A dialog that rises from the bottom edge, with drag snap points.
 * @tag und-bottom-sheet
 *
 * @slot - The sheet body.
 * @slot label - The title (overrides the `label` attribute).
 * @slot description - A short description under the title, announced with it (overrides the `description` attribute).
 * @slot footer - Actions.
 * @slot header-end - Content at the end of the header, before the close button (a badge, an action).
 *
 * @csspart dialog - The native `<dialog>` element (the panel).
 * @csspart grab - The drag zone that holds the handle.
 * @csspart handle - The drag handle bar.
 * @csspart header - Wraps the title and the close button.
 * @csspart title - The title heading.
 * @csspart description - Wraps the description slot.
 * @csspart body - The scrollable body.
 * @csspart footer - Wraps the footer slot.
 * @csspart close-button - The close button.
 *
 * @cssprop [--und-drawer-size] - Block size when there are no snap points.
 * @cssprop [--und-bottom-sheet-max-width] - Maximum inline size.
 * @cssprop [--und-bottom-sheet-radius] - Corner radius of the top corners.
 *
 * @cssstate open - The sheet is open.
 *
 * @fires {CustomEvent<{ index: number; fraction: number }>} und-snap-change - The sheet settled on another snap point.
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The user asked to open or close the sheet (`reason` is `swipe` for a swipe down). Cancelable.
 * @fires {CustomEvent<undefined>} und-after-open - The sheet opened and its entry animation finished.
 * @fires {CustomEvent<undefined>} und-after-close - The sheet closed and its exit animation finished.
 */
export class UndBottomSheet extends UndDrawer {
  static override tagName = 'und-bottom-sheet';
  static override styles = [dialogStyles, drawerStyles, bottomSheetStyles];

  static override properties = {
    ...UndDrawer.properties,
    snapPoints: {
      attribute: 'snap-points',
      converter: { fromAttribute: toSnapPoints, toAttribute: (v: number[]) => v.join(',') },
    },
    snap: { type: Number, reflect: true },
    handleLabel: { attribute: 'handle-label' },
    height: { reflect: true },
  };

  /**
   * Heights the sheet snaps to, as fractions of the viewport height (`0.4,0.9`),
   * lowest first. Without snap points the sheet has one height
   * (`--und-drawer-size`) and can only be dismissed by swiping.
   * @attr snap-points
   */
  declare snapPoints: number[];

  /**
   * Index into `snap-points` of the current height.
   * @attr snap
   */
  declare snap: number;

  /**
   * Height budget without snap points: `hug` (fits the content, at most 92%
   * of the viewport), `capped` (62%), `tall` (92%) or any CSS length. Unset
   * keeps the drawer size (`--und-drawer-size`, 50% of the viewport).
   * @attr height
   */
  declare height: string | undefined;

  /**
   * Accessible name of the resize handle (shown only with several snap points).
   * @attr handle-label
   */
  declare handleLabel: string;

  protected override widthProperty = '--und-bottom-sheet-max-width';

  #drag: DragState | undefined;
  #settleTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    this.placement = 'bottom';
    this.snapPoints = [];
    this.snap = 0;
    this.handleLabel = 'Sheet height';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('pointerdown', this.#onPointerDown);
    this.addEventListener('pointermove', this.#onPointerMove);
    this.addEventListener('pointerup', this.#onPointerEnd);
    this.addEventListener('pointercancel', this.#onPointerEnd);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.#settleTimer);
    this.removeEventListener('pointerdown', this.#onPointerDown);
    this.removeEventListener('pointermove', this.#onPointerMove);
    this.removeEventListener('pointerup', this.#onPointerEnd);
    this.removeEventListener('pointercancel', this.#onPointerEnd);
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (changed.has('height')) {
      const named = ['hug', 'capped', 'tall'].includes(this.height ?? '');
      const value = named ? '' : String(this.height ?? '').trim();
      if (!value) this.style.removeProperty('--und-drawer-size');
      else
        this.style.setProperty(
          '--und-drawer-size',
          /^\d+(\.\d+)?$/.test(value) ? `${value}px` : value,
        );
    }
    if (changed.has('open') && this.open) this.#applySnap(false);
    else if (changed.has('snap') || changed.has('snapPoints')) this.#applySnap(this.open);
  }

  #heights(): number[] {
    return this.snapPoints.map((fraction) => Math.round(fraction * window.innerHeight));
  }

  /** Sets the block size for the current snap point (nothing without snap points). */
  #applySnap(animate: boolean): void {
    const dialog = this.dialog;
    if (!dialog) return;
    const heights = this.#heights();
    const height = heights[Math.min(Math.max(this.snap, 0), heights.length - 1)];
    if (height === undefined) {
      dialog.style.removeProperty('--und-drawer-size');
      return;
    }
    if (animate) this.#settle(dialog);
    dialog.style.setProperty('--und-drawer-size', `${height}px`);
  }

  /** Animates the next size change, then goes back to plain transitions. */
  #settle(dialog: HTMLElement): void {
    dialog.classList.add('settling');
    clearTimeout(this.#settleTimer);
    this.#settleTimer = setTimeout(() => dialog.classList.remove('settling'), 400);
  }

  #setSnap(index: number): void {
    const clamped = Math.min(Math.max(index, 0), this.snapPoints.length - 1);
    if (clamped === this.snap) {
      this.#applySnap(true);
      return;
    }
    this.snap = clamped;
    this.emit('und-snap-change', { index: clamped, fraction: this.snapPoints[clamped] });
  }

  #onHandleKeydown = (event: KeyboardEvent): void => {
    const last = this.snapPoints.length - 1;
    const target =
      event.key === 'ArrowUp' || event.key === 'PageUp'
        ? this.snap + 1
        : event.key === 'ArrowDown' || event.key === 'PageDown'
          ? this.snap - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : undefined;
    if (target === undefined) return;
    event.preventDefault();
    this.#setSnap(target);
  };

  #onPointerDown = (event: PointerEvent): void => {
    const dialog = this.dialog;
    if (!dialog || !this.open || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const path = event.composedPath();
    if (path.some((node) => node instanceof HTMLButtonElement)) return;
    const zone = path.find(
      (node): node is HTMLElement =>
        node instanceof HTMLElement &&
        (node.classList.contains('grab') || node.classList.contains('header')),
    );
    if (!zone) return;
    clearTimeout(this.#settleTimer);
    dialog.classList.remove('settling');
    dialog.classList.add('dragging');
    try {
      zone.setPointerCapture(event.pointerId);
    } catch {
      // A pointer that is no longer active cannot be captured; the drag still tracks moves.
    }
    this.#drag = {
      zone,
      pointerId: event.pointerId,
      startY: event.clientY,
      startSize: dialog.getBoundingClientRect().height,
      lastY: event.clientY,
      lastAt: event.timeStamp,
      speed: 0,
    };
  };

  #sizeAt(drag: DragState, y: number): number {
    return Math.min(Math.max(drag.startSize - (y - drag.startY), 0), window.innerHeight);
  }

  #onPointerMove = (event: PointerEvent): void => {
    const drag = this.#drag;
    const dialog = this.dialog;
    if (!drag || !dialog || event.pointerId !== drag.pointerId) return;
    const elapsed = event.timeStamp - drag.lastAt;
    // Positive speed means moving down (the sheet shrinks).
    if (elapsed > 0) drag.speed = (event.clientY - drag.lastY) / elapsed;
    drag.lastY = event.clientY;
    drag.lastAt = event.timeStamp;
    dialog.style.setProperty('--und-drawer-size', `${this.#sizeAt(drag, event.clientY)}px`);
  };

  #onPointerEnd = (event: PointerEvent): void => {
    const drag = this.#drag;
    const dialog = this.dialog;
    if (!drag || !dialog || event.pointerId !== drag.pointerId) return;
    this.#drag = undefined;
    if (drag.zone.hasPointerCapture(drag.pointerId))
      drag.zone.releasePointerCapture(drag.pointerId);
    dialog.classList.remove('dragging');
    const flicking = Math.abs(drag.speed) > FLICK_SPEED;
    const projected = this.#sizeAt(drag, drag.lastY) - (flicking ? drag.speed * MOMENTUM_MS : 0);
    const heights = this.#heights();
    const lowest = heights[0] ?? drag.startSize;
    if (
      event.type === 'pointerup' &&
      this.closedBy !== 'none' &&
      this.variant !== 'alert' &&
      projected < lowest * DISMISS_SHARE
    ) {
      this.requestOpen(false, 'swipe');
      // A cancelled dismissal (or `closedby="none"`) springs back.
      if (this.open) this.#restore(dialog, heights, drag.startSize);
      return;
    }
    if (heights.length === 0) {
      this.#restoreDefault(dialog);
      return;
    }
    let nearest = 0;
    for (const [index, height] of heights.entries()) {
      if (Math.abs(height - projected) < Math.abs((heights[nearest] ?? 0) - projected)) {
        nearest = index;
      }
    }
    this.#setSnap(nearest);
  };

  #restore(dialog: HTMLElement, heights: number[], startSize: number): void {
    if (heights.length > 0) this.#setSnap(this.snap);
    else {
      this.#settle(dialog);
      dialog.style.setProperty('--und-drawer-size', `${startSize}px`);
      this.#restoreDefault(dialog);
    }
  }

  /** Without snap points the default size returns once the settle animation ran. */
  #restoreDefault(dialog: HTMLElement): void {
    this.#settle(dialog);
    dialog.style.removeProperty('--und-drawer-size');
  }

  #renderHandle(): TemplateResult {
    const count = this.snapPoints.length;
    if (count < 2) {
      return html`<div part="grab" class="grab" aria-hidden="true">
        <div part="handle" class="handle"></div>
      </div>`;
    }
    const fraction = this.snapPoints[this.snap] ?? 0;
    return html`<div
      part="grab"
      class="grab"
      role="slider"
      tabindex="0"
      aria-orientation="vertical"
      aria-label=${this.handleLabel}
      aria-valuemin="0"
      aria-valuemax=${count - 1}
      aria-valuenow=${this.snap}
      aria-valuetext=${`${Math.round(fraction * 100)}%`}
      @keydown=${this.#onHandleKeydown}
    >
      <div part="handle" class="handle"></div>
    </div>`;
  }

  protected override renderContent(): TemplateResult {
    return html`${this.#renderHandle()}${super.renderContent()}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-bottom-sheet': UndBottomSheet;
  }
}
