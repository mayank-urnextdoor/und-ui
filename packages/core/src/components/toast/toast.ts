/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { animationsSettled, defaultRole, defaultTrue, syncLabel } from '../../internal/overlay.js';
import { toastStyles } from './toast.styles.js';

export type ToastTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
export type ToastPriority = 'polite' | 'assertive';
/** `inverted`: the high-contrast inverted card (default). `surface`: a raised card with a tone stripe. */
export type ToastVariant = 'inverted' | 'surface';

/** Default auto-dismiss time for toasts without an action (research 02: at least 5 s). */
const DEFAULT_DURATION = 5000;

/** Whether a computed colour (rgb(), or oklch()/oklab() lightness) is dark; undefined when unreadable. */
function isDarkColor(value: string): boolean | undefined {
  const lab = /^okl(?:ch|ab)\(\s*([\d.]+)(%?)/.exec(value);
  if (lab) return Number(lab[1]) / (lab[2] ? 100 : 1) < 0.6;
  const rgb = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?/.exec(value);
  if (!rgb || rgb[4] === '0') return undefined;
  const [r, g, b] = [rgb[1], rgb[2], rgb[3]].map(Number) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

/** A drag this far (as a share of the toast's width) dismisses it. */
const SWIPE_THRESHOLD = 0.4;

/**
 * A short, non-blocking notification shown in an `und-toaster`. Toasts are
 * announced through the shared live region (polite, or assertive for
 * `priority="assertive"`), pause while hovered or focused, and can be
 * dismissed with Escape, the close button or a horizontal swipe.
 *
 * WCAG 2.2.1 / 2.2.6: a toast with an action (`slot="action"`) does not
 * auto-dismiss unless you set `duration`, and the toaster's hotkey (F8 by
 * default) moves focus to the newest toast.
 *
 * @summary A brief notification.
 * @tag und-toast
 *
 * @slot - The message.
 * @slot label - The title (overrides the `label` attribute).
 * @slot icon - An icon before the text.
 * @slot action - Action buttons.
 *
 * @csspart base - The toast layout.
 * @csspart title - The title.
 * @csspart description - The message.
 * @csspart actions - Wraps the action slot.
 * @csspart close-button - The close button.
 *
 * @cssprop [--und-toast-width] - Preferred inline size.
 * @cssprop [--und-toast-radius] - Corner radius.
 * @cssprop [--und-toast-control-size] - Size of the close button and height of action buttons.
 * @cssprop [--und-toast-drift] - How far the toast slides in from the toaster's edge (set by the toaster).
 *
 * @fires {CustomEvent<{ reason: string }>} und-dismiss - The toast is closing (`timeout`, `close-button`, `escape`, `swipe` or `programmatic`). It is removed after its exit animation.
 */
export class UndToast extends UndElement {
  static override tagName = 'und-toast';
  static override styles = toastStyles;

  static override properties = {
    label: {},
    tone: { reflect: true },
    variant: { reflect: true },
    duration: { type: Number },
    priority: {},
    dismissible: { converter: defaultTrue },
    closeLabel: { attribute: 'close-label' },
  };

  /**
   * The title.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Color intent.
   * @attr tone
   */
  declare tone: ToastTone;

  /**
   * Look of the card: `inverted` (default, dark on a light page; `danger`
   * paints it in the danger color) or `surface` (a raised card with a stripe
   * in the tone color).
   * @attr variant
   */
  declare variant: ToastVariant;

  /**
   * Time in ms before the toast dismisses itself; `0` keeps it until closed.
   * Defaults to 5000, or 0 when the toast has an action.
   * @attr duration
   */
  declare duration: number | undefined;

  /**
   * `assertive` interrupts the screen reader; reserve it for errors.
   * @attr priority
   */
  declare priority: ToastPriority;

  /**
   * Shows the close button (default). Set `dismissible="false"` to hide it;
   * Escape and swipe still work.
   * @attr dismissible
   */
  declare dismissible: boolean;

  /**
   * Accessible name of the close button.
   * @attr close-label
   */
  declare closeLabel: string;

  #timer: ReturnType<typeof setTimeout> | undefined;
  #remaining = 0;
  #startedAt = 0;
  #running = false;
  #closing = false;
  #drag: { id: number; x: number; dx: number; moved: boolean } | undefined;
  #suppressClick = false;
  #hasAction = false;
  #hasDescription = false;

  constructor() {
    super();
    this.tone = 'neutral';
    this.variant = 'inverted';
    this.priority = 'polite';
    this.dismissible = true;
    this.closeLabel = 'Close';
  }

  /** The text read out when the toast appears: title and message. */
  get announcement(): string {
    const title = this.label ?? this.querySelector('[slot="label"]')?.textContent ?? '';
    const message = [...this.childNodes]
      .filter((node) => !(node instanceof Element && node.hasAttribute('slot')))
      .map((node) => node.textContent ?? '')
      .join('');
    return [title, message]
      .map((part) => part.replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .join('. ');
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    defaultRole(this, 'group');
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('pointerdown', this.#onPointerDown);
    this.addEventListener('pointermove', this.#onPointerMove);
    this.addEventListener('pointerup', this.#onPointerUp);
    this.addEventListener('pointercancel', this.#onPointerUp);
    this.addEventListener('click', this.#onClickCapture, true);
    this.#schemeQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    this.#schemeQuery?.addEventListener('change', this.#syncInk);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#clearTimer();
    this.#running = false;
    this.removeEventListener('keydown', this.#onKeydown);
    this.removeEventListener('pointerdown', this.#onPointerDown);
    this.removeEventListener('pointermove', this.#onPointerMove);
    this.removeEventListener('pointerup', this.#onPointerUp);
    this.removeEventListener('pointercancel', this.#onPointerUp);
    this.removeEventListener('click', this.#onClickCapture, true);
    this.#schemeQuery?.removeEventListener('change', this.#syncInk);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('label')) syncLabel(this, this.label, changed.get('label'));
    if (changed.has('tone') || changed.has('variant')) this.#syncInk();
  }

  /**
   * Slotted controls follow the card's surface, not the page: a dark card gets
   * dark-scheme tokens (light text, light link, white-tint secondary button), a
   * light card light-scheme ones. The surface depends on tone, variant, theme
   * and mode, so it is read from the painted background.
   */
  #syncInk = (): void => {
    if (!this.isConnected) return;
    const dark = isDarkColor(getComputedStyle(this).backgroundColor);
    if (dark === undefined) this.removeAttribute('data-ink');
    else this.setAttribute('data-ink', dark ? 'dark' : 'light');
  };

  #schemeQuery: MediaQueryList | undefined;

  /** The auto-dismiss time actually used. */
  get effectiveDuration(): number {
    if (this.duration !== undefined && Number.isFinite(this.duration)) {
      return Math.max(0, this.duration);
    }
    return this.#hasAction || this.querySelector('[slot="action"]') ? 0 : DEFAULT_DURATION;
  }

  /** @internal Starts the auto-dismiss timer (called by the toaster). */
  start(paused = false): void {
    if (this.#running || this.#closing) return;
    this.#running = true;
    this.#remaining = this.effectiveDuration;
    if (!paused) this.resume();
  }

  /** Pauses the auto-dismiss timer (hover, focus, window blur). */
  pause(): void {
    if (this.#timer === undefined) return;
    this.#clearTimer();
    this.#remaining = Math.max(0, this.#remaining - (performance.now() - this.#startedAt));
  }

  /** Resumes the auto-dismiss timer. */
  resume(): void {
    if (!this.#running || this.#closing || this.#timer !== undefined || this.#remaining <= 0) {
      return;
    }
    this.#startedAt = performance.now();
    this.#timer = setTimeout(() => this.dismiss('timeout'), this.#remaining);
  }

  /** Closes the toast with its exit animation, then removes it. */
  async dismiss(reason = 'programmatic'): Promise<void> {
    if (this.#closing) return;
    this.#closing = true;
    this.#clearTimer();
    this.emit('und-dismiss', { reason });
    this.toggleAttribute('data-closing', true);
    await animationsSettled(this);
    this.remove();
  }

  #clearTimer(): void {
    if (this.#timer !== undefined) clearTimeout(this.#timer);
    this.#timer = undefined;
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented) return;
    event.preventDefault();
    event.stopPropagation();
    void this.dismiss('escape');
  };

  #onPointerDown = (event: PointerEvent): void => {
    if (event.button !== 0 || this.#closing) return;
    this.#drag = { id: event.pointerId, x: event.clientX, dx: 0, moved: false };
  };

  #onPointerMove = (event: PointerEvent): void => {
    const drag = this.#drag;
    if (!drag || drag.id !== event.pointerId) return;
    drag.dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(drag.dx) < 8) return;
    if (!drag.moved) {
      drag.moved = true;
      try {
        this.setPointerCapture(event.pointerId);
      } catch {
        // The pointer is already gone (for example a cancelled touch).
      }
      this.toggleAttribute('data-dragging', true);
      this.pause();
    }
    this.style.setProperty('--_drag', `${drag.dx}px`);
  };

  #onPointerUp = (event: PointerEvent): void => {
    const drag = this.#drag;
    if (!drag || drag.id !== event.pointerId) return;
    this.#drag = undefined;
    if (!drag.moved) return;
    this.#suppressClick = true;
    setTimeout(() => (this.#suppressClick = false));
    this.removeAttribute('data-dragging');
    const width = this.getBoundingClientRect().width || 1;
    if (Math.abs(drag.dx) / width >= SWIPE_THRESHOLD && event.type === 'pointerup') {
      // Fly out the way it was dragged (the sign already follows the screen).
      this.style.setProperty('--_drag', `${Math.sign(drag.dx) * width * 1.2}px`);
      void this.dismiss('swipe');
    } else {
      this.style.removeProperty('--_drag');
      if (!this.matches(':hover')) this.resume();
    }
  };

  #onClickCapture = (event: MouseEvent): void => {
    // A drag that ends on a button is not a click.
    if (this.#suppressClick) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  #onDescriptionSlotChange = (event: Event): void => {
    const nodes = (event.target as HTMLSlotElement).assignedNodes({ flatten: true });
    this.#hasDescription = nodes.some(
      (node) => node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()),
    );
    this.requestUpdate();
  };

  #onActionSlotChange = (event: Event): void => {
    this.#hasAction = (event.target as HTMLSlotElement).assignedElements().length > 0;
    this.requestUpdate();
  };

  protected override render(): TemplateResult {
    return html`<div part="base" class="toast">
      <slot name="icon"></slot>
      <div class="content ${this.#hasDescription ? 'described' : ''}">
        <div part="title" class="title"><slot name="label">${this.label}</slot></div>
        <div part="description" class="description">
          <slot @slotchange=${this.#onDescriptionSlotChange}></slot>
        </div>
      </div>
      <div class="end">
        <div part="actions" class="actions" ?hidden=${!this.#hasAction}>
          <slot name="action" @slotchange=${this.#onActionSlotChange}></slot>
        </div>
        ${
          this.dismissible
            ? html`<button
                type="button"
                part="close-button"
                class="close"
                aria-label=${this.closeLabel}
                @click=${() => void this.dismiss('close-button')}
              >
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M5 5l10 10M15 5L5 15"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                  />
                </svg>
              </button>`
            : nothing
        }
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-toast': UndToast;
  }
}
