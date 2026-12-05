/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';

export type ResizeOrientation = 'vertical' | 'horizontal';

export interface ResizeDetail {
  /** Size of the resized element as a percentage of its container. */
  value: number;
  collapsed: boolean;
}

/**
 * A draggable divider that resizes the element before it (or the element
 * named by `for`), following the WAI-ARIA window splitter pattern: the host
 * is a focusable `separator` whose `aria-valuenow` is the size of that
 * element as a percentage of its container.
 *
 * `orientation="vertical"` (default) is a vertical bar between side-by-side
 * panes: Left and Right arrows resize it (mirrored in RTL). `horizontal` is
 * a horizontal bar between stacked panes: Up and Down. Home and End jump to
 * the minimum and maximum, Enter collapses and restores a `collapsible`
 * handle. Dragging is never the only way: every size is reachable with keys.
 *
 * The resized element gets its `inline-size` (vertical bar) or `block-size`
 * (horizontal bar) set as a percentage. Give it `flex: none` or lay both
 * panes out in a flex row or column.
 *
 * Always give the handle a name (`label`, `aria-label` or `aria-labelledby`).
 *
 * @summary A keyboard and pointer splitter that resizes the adjacent pane.
 * @tag und-resize-handle
 *
 * @fires {CustomEvent<ResizeDetail>} und-resize - The user changed the size, by keys or by dragging.
 *
 * @csspart line - The visible line.
 *
 * @cssprop [--und-resize-handle-size] - Hit area thickness (24 px, the WCAG minimum, by default).
 * @cssprop [--und-resize-handle-line] - Visible line thickness.
 * @cssprop [--und-resize-handle-color] - Line color.
 */
export class UndResizeHandle extends UndElement {
  static override tagName = 'und-resize-handle';

  static override properties = {
    orientation: { reflect: true },
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    collapsible: { type: Boolean, reflect: true },
    collapsed: { type: Boolean, reflect: true },
    for: { reflect: true },
    label: {},
    _dragging: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_hit: var(--und-resize-handle-size, var(--und-space-6, 1.5rem));
        --_line: var(--und-resize-handle-line, var(--und-border-width, 1px));

        position: relative;
        z-index: var(--und-z-raised, 1);
        display: block;
        flex: none;
        box-sizing: border-box;
        inline-size: var(--_line);
        align-self: stretch;
        cursor: col-resize;
        touch-action: none;
        user-select: none;
      }

      :host([hidden]) {
        display: none;
      }

      :host([orientation='horizontal']) {
        inline-size: auto;
        block-size: var(--_line);
        cursor: row-resize;
      }

      :host(:focus-visible) {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      .line {
        position: absolute;
        inset: 0;
        background-color: var(--und-resize-handle-color, var(--und-border-default, #c8c9d1));
        transition: background-color var(--und-duration-fast, 120ms) ease;
      }

      :host(:hover) .line,
      .line.dragging {
        background-color: var(--und-resize-handle-color, var(--und-border-strong, #4d4f58));
      }

      /* A larger invisible hit area around the line (WCAG 2.5.8 target size). */
      .line::after {
        content: '';
        position: absolute;
        inset-block: 0;
        inset-inline: calc((var(--_line) - var(--_hit)) / 2);
      }

      :host([orientation='horizontal']) .line::after {
        inset-block: calc((var(--_line) - var(--_hit)) / 2);
        inset-inline: 0;
      }

      @media (prefers-reduced-motion: reduce) {
        .line {
          transition: none;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .line {
          transition: none;
        }
      }

      @media (forced-colors: active) {
        .line {
          background-color: ButtonBorder;
        }

        :host(:hover) .line,
        .line.dragging {
          background-color: Highlight;
        }

        :host(:focus-visible) {
          outline-color: Highlight;
        }
      }
    }
  `;

  /**
   * `vertical` (default): a vertical bar that resizes width. `horizontal`: a horizontal bar that resizes height.
   * @attr orientation
   */
  declare orientation: ResizeOrientation;

  /**
   * Size of the resized element as a percentage of its container. Unset: measured from the layout.
   * @attr value
   */
  declare value: number | undefined;

  /**
   * Smallest size, in percent.
   * @attr min
   */
  declare min: number;

  /**
   * Largest size, in percent.
   * @attr max
   */
  declare max: number;

  /**
   * Percent moved by one arrow key press.
   * @attr step
   */
  declare step: number;

  /**
   * Lets Enter collapse the element to nothing and restore it.
   * @attr collapsible
   */
  declare collapsible: boolean;

  /**
   * The element is collapsed (size zero).
   * @attr collapsed
   */
  declare collapsed: boolean;

  /**
   * Id of the element to resize. Default: the previous sibling.
   * @attr for
   */
  declare for: string | undefined;

  /**
   * Accessible name (English default; override per locale). An `aria-label` or `aria-labelledby` attribute wins.
   * @attr label
   */
  declare label: string;

  declare _dragging: boolean;

  readonly #dir = new LocaleDirController(this);
  #restore: number | undefined;
  #ownLabel = false;

  constructor() {
    super();
    this.orientation = 'vertical';
    this.min = 10;
    this.max = 90;
    this.step = 5;
    this.collapsible = false;
    this.collapsed = false;
    this.label = 'Resize';
    this._dragging = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    // Roles and states are plain attributes (not ElementInternals) so every engine and checker reads them.
    this.setAttribute('role', 'separator');
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('pointerdown', this.#onPointerDown);
    this.addEventListener('pointermove', this.#onPointerMove);
    this.addEventListener('pointerup', this.#onPointerEnd);
    this.addEventListener('pointercancel', this.#onPointerEnd);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this.#onKeydown);
    this.removeEventListener('pointerdown', this.#onPointerDown);
    this.removeEventListener('pointermove', this.#onPointerMove);
    this.removeEventListener('pointerup', this.#onPointerEnd);
    this.removeEventListener('pointercancel', this.#onPointerEnd);
  }

  /** The element this handle resizes. */
  get target(): HTMLElement | null {
    if (this.for) {
      const root = this.getRootNode() as Document | ShadowRoot;
      return root.getElementById?.(this.for) ?? null;
    }
    return this.previousElementSibling as HTMLElement | null;
  }

  get #vertical(): boolean {
    return this.orientation !== 'horizontal';
  }

  /** Smallest value the ARIA range advertises (zero when the handle can collapse). */
  get #ariaMin(): number {
    return this.collapsible ? 0 : this.min;
  }

  #containerSize(target: HTMLElement): number {
    const box = (target.parentElement ?? target).getBoundingClientRect();
    return this.#vertical ? box.width : box.height;
  }

  #measure(): number | undefined {
    const target = this.target;
    if (!target) return undefined;
    const container = this.#containerSize(target);
    if (container <= 0) return undefined;
    const box = target.getBoundingClientRect();
    return ((this.#vertical ? box.width : box.height) / container) * 100;
  }

  #clamp(value: number): number {
    return Math.min(this.max, Math.max(this.min, value));
  }

  /** Writes the size to the target (CSSOM, never a style attribute string). */
  #apply(): void {
    const target = this.target;
    if (!target || this.value === undefined) return;
    const size = this.collapsed ? '0%' : `${this.value}%`;
    if (this.#vertical) target.style.inlineSize = size;
    else target.style.blockSize = size;
    target.style.flexShrink = '0';
  }

  #sync(): void {
    if (isServer) return;
    this.setAttribute('aria-orientation', this.#vertical ? 'vertical' : 'horizontal');
    this.setAttribute('aria-valuemin', String(this.#ariaMin));
    this.setAttribute('aria-valuemax', String(this.max));
    if (this.value !== undefined) {
      this.setAttribute('aria-valuenow', String(Math.round(this.collapsed ? 0 : this.value)));
    }
    // An author-provided name wins; ours is only set (and updated) while none was given.
    if (
      this.#ownLabel ||
      (!this.hasAttribute('aria-label') && !this.hasAttribute('aria-labelledby'))
    ) {
      this.setAttribute('aria-label', this.label);
      this.#ownLabel = true;
    }
    const id = this.target?.id;
    if (id) this.setAttribute('aria-controls', id);
  }

  protected override firstUpdated(): void {
    if (this.value === undefined) {
      // After this update, so the new value renders in its own cycle.
      queueMicrotask(() => {
        const measured = this.#measure();
        if (measured !== undefined && this.value === undefined) {
          this.value = Math.round(measured * 10) / 10;
        }
      });
    }
    if (!this.hasAttribute('aria-label') && !this.hasAttribute('aria-labelledby') && !this.label) {
      warnOnce('resize-handle-name', '<und-resize-handle> needs an accessible name (`label`).');
    }
  }

  protected override updated(): void {
    this.#sync();
    this.#apply();
  }

  #commit(value: number, collapsed = false): void {
    if (!collapsed) this.#restore = undefined;
    this.value = collapsed ? this.value : Math.round(this.#clamp(value) * 10) / 10;
    this.collapsed = collapsed;
    this.emit<ResizeDetail>('und-resize', {
      value: collapsed ? 0 : (this.value ?? 0),
      collapsed,
    });
  }

  #toggleCollapse(): void {
    if (!this.collapsible) return;
    if (this.collapsed) {
      this.#commit(this.#restore ?? this.value ?? this.min);
    } else {
      this.#restore = this.value ?? this.#measure();
      this.#commit(this.value ?? this.min, true);
    }
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const vertical = this.#vertical;
    let delta = 0;
    let absolute: number | undefined;
    switch (event.key) {
      case 'ArrowRight':
        if (vertical) delta = this.#dir.isRtl ? -1 : 1;
        break;
      case 'ArrowLeft':
        if (vertical) delta = this.#dir.isRtl ? 1 : -1;
        break;
      case 'ArrowDown':
        if (!vertical) delta = 1;
        break;
      case 'ArrowUp':
        if (!vertical) delta = -1;
        break;
      case 'Home':
        absolute = this.min;
        break;
      case 'End':
        absolute = this.max;
        break;
      case 'Enter':
        event.preventDefault();
        this.#toggleCollapse();
        return;
      default:
        return;
    }
    if (delta === 0 && absolute === undefined) return;
    event.preventDefault();
    const current = this.collapsed ? this.min : (this.value ?? this.#measure() ?? this.min);
    this.#commit(absolute ?? current + delta * this.step);
  };

  #onPointerDown = (event: PointerEvent): void => {
    if (event.button !== 0 || !this.target) return;
    event.preventDefault();
    // The pointer is already on the handle: scrolling it into view would shift the layout mid-drag.
    this.focus({ preventScroll: true });
    this._dragging = true;
    try {
      this.setPointerCapture(event.pointerId);
    } catch {
      // A synthetic or already-ended pointer cannot be captured; dragging still follows move events.
    }
  };

  #onPointerMove = (event: PointerEvent): void => {
    if (!this._dragging) return;
    const target = this.target;
    if (!target) return;
    const container = this.#containerSize(target);
    if (container <= 0) return;
    const box = target.getBoundingClientRect();
    let size: number;
    if (!this.#vertical) size = event.clientY - box.top;
    else size = this.#dir.isRtl ? box.right - event.clientX : event.clientX - box.left;
    this.#commit((size / container) * 100);
  };

  #onPointerEnd = (event: PointerEvent): void => {
    if (!this._dragging) return;
    this._dragging = false;
    if (this.hasPointerCapture?.(event.pointerId)) this.releasePointerCapture(event.pointerId);
  };

  protected override render(): TemplateResult {
    return html`<span part="line" class="line ${this._dragging ? 'dragging' : ''}"></span>`;
  }
}
