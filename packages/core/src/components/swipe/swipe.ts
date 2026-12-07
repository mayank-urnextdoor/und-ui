/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';

export type SwipeSide = 'leading' | 'trailing';
export type SwipeBehavior = 'reveal' | 'commit';

/** Detail of `und-swipe-change`. */
export interface SwipeChangeDetail {
  /** The side now open, or `null` when the row rests closed. */
  open: SwipeSide | null;
}

/** Detail of `und-swipe-action`. */
export interface SwipeActionDetail {
  action: HTMLElement;
  side: SwipeSide;
}

/** Pixels of horizontal travel before a drag is claimed. */
const CLAIM_DISTANCE = 8;
/** A release faster than this (px/ms) goes the way it moves. */
const FLICK_SPEED = 0.4;
/** A trackpad swipe ends after this long without wheel events. */
const WHEEL_IDLE_MS = 120;
/** Wheel events larger than this are mouse-wheel notches, never a swipe. */
const MAX_TRACKPAD_DELTA = 80;

/**
 * A row that uncovers actions when it is swiped sideways, the way a mail row
 * shows Archive and Delete on a phone. Put the row in the default slot and
 * `und-swipe-action` buttons in the `leading` (uncovered by dragging toward
 * the inline end) and `trailing` slots. A finger, a pen or a trackpad's
 * two-finger swipe drags the row; a mouse drag and a mouse wheel never do,
 * and a mostly vertical drag stays the scroller's.
 *
 * The gesture is a touch accelerator and never the only path to a verb: every
 * action must also be reachable through the row's own content (a menu or a
 * button). So the panels are `inert` while the row is closed and no hidden
 * button is a tab stop. An open row closes on a tap on its content (which
 * activates nothing), on a press elsewhere, when the page scrolls, on Escape
 * and after an action runs.
 *
 * `behavior="commit"` runs the outermost action when the swipe goes far
 * enough, instead of resting open. Clip the inline axis of the element that
 * holds the rows (`overflow-inline: clip`) if rows sit beside each other.
 *
 * @summary A row that uncovers actions when swiped sideways.
 * @tag und-swipe
 *
 * @slot - The row content.
 * @slot leading - `und-swipe-action` elements uncovered by dragging toward the inline end.
 * @slot trailing - `und-swipe-action` elements uncovered by dragging toward the inline start.
 *
 * @csspart surface - The row, drawn above the panels.
 *
 * @fires {CustomEvent<SwipeChangeDetail>} und-swipe-change - The open side changed.
 * @fires {CustomEvent<SwipeActionDetail>} und-swipe-action - An action was activated.
 *
 * @cssprop [--und-swipe-surface] - Background of the row (opaque, so it hides the panels).
 * @cssprop [--und-swipe-duration] - Settle duration.
 */
export class UndSwipe extends UndElement {
  static override tagName = 'und-swipe';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    behavior: { reflect: true },
    open: { reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        position: relative;
        min-inline-size: 0;
        overflow: hidden;
      }

      :host([hidden]) {
        display: none;
      }

      .panel {
        position: absolute;
        inset-block: 0;
        display: flex;
        inline-size: max-content;
        visibility: hidden;
      }

      .leading {
        inset-inline-start: 0;
      }

      .trailing {
        inset-inline-end: 0;
      }

      :host([data-revealed]) .panel {
        visibility: visible;
      }

      .surface {
        position: relative;
        background-color: var(--und-swipe-surface, var(--und-bg-surface, #fff));
        /* The row follows a finger or a trackpad; vertical panning stays native. */
        touch-action: pan-y;
        transform: translateX(var(--_x, 0px));
        transition: transform var(--und-swipe-duration, var(--und-duration-fast, 175ms))
          var(--und-ease-move, ease);
      }

      :host([data-dragging]) .surface {
        transition: none;
      }

      @media (prefers-reduced-motion: reduce) {
        .surface {
          transition-duration: 0s;
        }
      }
    }
  `;

  /**
   * What a swipe does: `reveal` rests the row open with every action a real
   * button; `commit` runs the outermost action when the swipe goes far enough.
   * @attr behavior
   */
  declare behavior: SwipeBehavior;

  /**
   * The side currently open (`leading` or `trailing`), if any. Set it to
   * open a side from code, or remove it to close.
   * @attr open
   */
  declare open: SwipeSide | null;

  /**
   * Turns the gesture off. The actions stay in the DOM.
   * @attr disabled
   */
  declare disabled: boolean;

  #offset = 0;
  #dragging = false;

  #setDragging(on: boolean): void {
    this.#dragging = on;
    this.toggleAttribute('data-dragging', on);
  }

  #pointer: { id: number; x: number; y: number; start: number; locked: boolean } | undefined;
  #samples: { x: number; t: number }[] = [];
  #wheelTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    this.behavior = 'reveal';
    this.open = null;
    this.disabled = false;
    if (!isServer) {
      this.addEventListener('keydown', this.#onKeydown);
      this.addEventListener('click', this.#onClickCapture, true);
      this.addEventListener('click', this.#onClick);
      this.addEventListener('wheel', this.#onWheel, { passive: false });
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#unwatchOutside();
    clearTimeout(this.#wheelTimer);
  }

  /** `1` when the inline end is physically right. */
  get #sign(): 1 | -1 {
    return getComputedStyle(this).direction === 'rtl' ? -1 : 1;
  }

  #panelWidth(side: SwipeSide): number {
    const panel = this.renderRoot.querySelector<HTMLElement>(`.panel.${side}`);
    if (!panel || !this.querySelector(`:scope > [slot="${side}"]`)) return 0;
    return panel.getBoundingClientRect().width;
  }

  /** Moves the row to a logical offset (positive: toward the inline end). */
  #setOffset(offset: number): void {
    this.#offset = offset;
    this.style.setProperty('--_x', `${offset * this.#sign}px`);
    const revealed = offset !== 0;
    this.toggleAttribute('data-revealed', revealed);
  }

  #restingOffset(side: SwipeSide | null): number {
    if (side === 'leading') return this.#panelWidth('leading');
    if (side === 'trailing') return -this.#panelWidth('trailing');
    return 0;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('open') && this.open !== 'leading' && this.open !== 'trailing') {
      this.open = null;
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('open') && !this.#dragging) {
      this.toggleAttribute('data-revealed', this.open !== null || this.#offset !== 0);
      this.#setOffset(this.#restingOffset(this.open));
      if (this.open) this.#watchOutside();
      else this.#unwatchOutside();
      if (changed.get('open') !== undefined || this.open !== null) {
        this.emit('und-swipe-change', { open: this.open });
      }
    }
  }

  /** Opens a side. */
  openSide(side: SwipeSide): void {
    if (!this.disabled) this.open = side;
  }

  /** Closes the row. */
  close(): void {
    this.open = null;
  }

  // A press elsewhere, or a scroll with focus outside, closes an open row.
  #watchOutside(): void {
    document.addEventListener('pointerdown', this.#onOutside, true);
    document.addEventListener('scroll', this.#onScrollOutside, true);
  }

  #unwatchOutside(): void {
    document.removeEventListener('pointerdown', this.#onOutside, true);
    document.removeEventListener('scroll', this.#onScrollOutside, true);
  }

  #onOutside = (event: Event): void => {
    if (!event.composedPath().includes(this)) this.close();
  };

  #onScrollOutside = (event: Event): void => {
    const target = event.target;
    if (target instanceof Node && this.contains(target)) return;
    if (!this.matches(':focus-within')) this.close();
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.open) {
      event.stopPropagation();
      this.close();
    }
  };

  #onClick = (event: MouseEvent): void => {
    const path = event.composedPath();
    const action = path.find(
      (node): node is HTMLElement =>
        node instanceof HTMLElement && node.localName === 'und-swipe-action',
    );
    if (action) {
      const side = action.getAttribute('slot') === 'leading' ? 'leading' : 'trailing';
      this.emit('und-swipe-action', { action, side } satisfies SwipeActionDetail);
      this.close();
      return;
    }
  };

  // A tap on an open row's own content closes it and activates nothing, so
  // this runs before the content's own handlers.
  #onClickCapture = (event: MouseEvent): void => {
    if (!this.open) return;
    const path = event.composedPath();
    const onAction = path.some(
      (node) => node instanceof HTMLElement && node.localName === 'und-swipe-action',
    );
    const onSurface = path.some(
      (node) => node instanceof HTMLElement && node.classList?.contains('surface'),
    );
    if (onSurface && !onAction) {
      event.preventDefault();
      event.stopImmediatePropagation();
      this.close();
    }
  };

  #onPointerDown = (event: PointerEvent): void => {
    // Fingers and pens only: a mouse drag never swipes a row.
    if (this.disabled || event.pointerType === 'mouse' || !event.isPrimary) return;
    this.#pointer = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      start: this.#offset,
      locked: false,
    };
    this.#samples = [{ x: event.clientX, t: event.timeStamp }];
  };

  #onPointerMove = (event: PointerEvent): void => {
    const pointer = this.#pointer;
    if (!pointer || event.pointerId !== pointer.id) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!pointer.locked) {
      if (Math.abs(dy) > CLAIM_DISTANCE && Math.abs(dy) >= Math.abs(dx)) {
        this.#pointer = undefined;
        return;
      }
      if (Math.abs(dx) < CLAIM_DISTANCE || Math.abs(dx) <= Math.abs(dy)) return;
      pointer.locked = true;
      this.#setDragging(true);
      this.toggleAttribute('data-revealed', true);
      try {
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      } catch {
        // A synthetic or already-ended pointer cannot be captured; the drag still follows.
      }
    }
    this.#samples.push({ x: event.clientX, t: event.timeStamp });
    if (this.#samples.length > 6) this.#samples.shift();
    this.#drag(pointer.start + dx * this.#sign);
  };

  #onPointerEnd = (event: PointerEvent): void => {
    const pointer = this.#pointer;
    if (!pointer || event.pointerId !== pointer.id) return;
    this.#pointer = undefined;
    if (!pointer.locked) return;
    const first = this.#samples[0];
    const last = this.#samples[this.#samples.length - 1];
    const velocity =
      first && last && last.t > first.t
        ? ((last.x - first.x) / (last.t - first.t)) * this.#sign
        : 0;
    this.#release(velocity);
  };

  #onWheel = (event: WheelEvent): void => {
    // Only a trackpad's two-finger swipe: small, mostly horizontal deltas.
    if (
      this.disabled ||
      event.ctrlKey ||
      event.deltaMode !== 0 ||
      Math.abs(event.deltaX) <= Math.abs(event.deltaY) ||
      Math.abs(event.deltaX) > MAX_TRACKPAD_DELTA
    ) {
      return;
    }
    event.preventDefault();
    this.#setDragging(true);
    this.toggleAttribute('data-revealed', true);
    this.#drag(this.#offset - event.deltaX * this.#sign);
    clearTimeout(this.#wheelTimer);
    this.#wheelTimer = setTimeout(() => this.#release(0), WHEEL_IDLE_MS);
  };

  /** Follows the gesture, clamped to the panels' widths. */
  #drag(offset: number): void {
    const max = this.#panelWidth('leading');
    const min = -this.#panelWidth('trailing');
    const room = this.behavior === 'commit' ? this.offsetWidth : 0;
    this.#setOffset(Math.max(min - room, Math.min(max + room, offset)));
  }

  #release(velocity: number): void {
    this.#setDragging(false);
    const offset = this.#offset;
    const leading = this.#panelWidth('leading');
    const trailing = this.#panelWidth('trailing');
    if (this.behavior === 'commit') {
      const far = this.offsetWidth * 0.6;
      const side: SwipeSide | null = offset > far ? 'leading' : offset < -far ? 'trailing' : null;
      const action = side ? this.#outermost(side) : null;
      if (side && action && !(action as HTMLElement & { disabled?: boolean }).disabled) {
        this.emit('und-swipe-action', { action, side } satisfies SwipeActionDetail);
        this.open = null;
        this.#setOffset(0);
        return;
      }
    }
    // As in a UIKit list: a fast release goes the way it moves, a slow one
    // past half the panel opens it.
    let next: SwipeSide | null = null;
    if (offset > 0 && leading > 0) {
      next =
        velocity > FLICK_SPEED || (Math.abs(velocity) <= FLICK_SPEED && offset > leading / 2)
          ? 'leading'
          : null;
    } else if (offset < 0 && trailing > 0) {
      next =
        velocity < -FLICK_SPEED || (Math.abs(velocity) <= FLICK_SPEED && -offset > trailing / 2)
          ? 'trailing'
          : null;
    }
    if (next === this.open) {
      // No change of state: settle the row back to where that state rests.
      this.#setOffset(this.#restingOffset(next));
      this.toggleAttribute('data-revealed', next !== null);
    } else this.open = next;
  }

  #outermost(side: SwipeSide): HTMLElement | null {
    const actions = this.querySelectorAll<HTMLElement>(`:scope > [slot="${side}"]`);
    return actions[actions.length - 1] ?? null;
  }

  protected override render(): TemplateResult {
    const closed = this.open === null;
    return html`<div class="base">
      <div class="panel leading" ?inert=${closed || this.open !== 'leading'}>
        <slot name="leading"></slot>
      </div>
      <div class="panel trailing" ?inert=${closed || this.open !== 'trailing'}>
        <slot name="trailing"></slot>
      </div>
      <div
        part="surface"
        class="surface"
        @pointerdown=${this.#onPointerDown}
        @pointermove=${this.#onPointerMove}
        @pointerup=${this.#onPointerEnd}
        @pointercancel=${this.#onPointerEnd}
      >
        <slot></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-swipe': UndSwipe;
  }
}
