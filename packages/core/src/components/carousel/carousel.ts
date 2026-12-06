/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';
import { carouselStyles } from './carousel.styles.js';

export type CarouselPicker = 'tabs' | 'buttons' | 'none';
export type CarouselLayout = 'slide' | 'scroll';

export interface CarouselChangeDetail {
  index: number;
  count: number;
}

/** Horizontal distance (px) a touch must travel to count as a swipe. */
const SWIPE_DISTANCE = 48;
/** Longest wait for `scrollend` after a programmatic scroll (browsers without the event). */
const SCROLL_SETTLE = 900;

/**
 * A carousel after the WAI-ARIA Authoring Practices pattern. Each direct child
 * is one slide; only the current slide is visible. The host is a `region` with
 * `aria-roledescription="carousel"`, every slide is a `group` (or `tabpanel`
 * with the tab picker) with `aria-roledescription="slide"` and a label such as
 * "2 of 5". Previous and next buttons and a slide picker (tabs by default)
 * move between slides; touch users can swipe.
 *
 * `layout="scroll"` turns it into a horizontal scroll strip: every slide stays
 * visible at its own width (or `slides-per-view` per view, with an optional
 * `peek` of the next one), `snap` snaps slides to the start edge, the edges
 * fade while more content is off screen, and previous and next page by one
 * view. The current index follows the slide nearest the start edge.
 *
 * Automatic rotation is OFF by default. With `autoplay` it shows a
 * start/stop button, stops when the pointer is over the carousel, stops for
 * good when keyboard focus enters it (until the reader presses start), does
 * not start under `prefers-reduced-motion`, and makes the slide area
 * `aria-live="off"` while rotating (`polite` otherwise).
 *
 * @summary Slides with previous/next, a slide picker, swipe and optional, pausable rotation.
 * @tag und-carousel
 *
 * @slot - The slides.
 *
 * @fires {CustomEvent<{ index: number, count: number }>} und-slide-change - The current slide changed.
 *
 * @csspart viewport - The slide area (the scroller with `layout="scroll"`).
 * @csspart controls - The row with the slide picker, below the slides.
 * @csspart rotation - The row with the start/stop rotation button.
 * @csspart previous - The previous button, over the start edge of the slides.
 * @csspart next - The next button, over the end edge of the slides.
 * @csspart picker - The slide picker.
 * @csspart dot - One picker button.
 *
 * @cssprop [--und-carousel-radius] - Corner radius of the slide area.
 * @cssprop [--und-carousel-button-size] - Size of the round previous/next buttons (default 1.75rem).
 * @cssprop [--und-carousel-dot-size] - Size of the picker dots (default 0.375rem).
 * @cssprop [--und-carousel-gap] - Space between slides with `layout="scroll"`.
 * @cssprop [--und-carousel-padding] - Inline padding inside the scroller (also the snap edge).
 * @cssprop [--und-carousel-peek] - How much of the next slide shows with `peek`.
 * @cssprop [--und-carousel-fade-size] - Width of the edge fade with `layout="scroll"` (0 turns it off).
 */
export class UndCarousel extends UndElement {
  static override tagName = 'und-carousel';
  static override styles = carouselStyles;

  static override properties = {
    index: { type: Number, reflect: true },
    label: {},
    picker: { reflect: true },
    loop: { type: Boolean, reflect: true },
    layout: { reflect: true },
    slidesPerView: { type: Number, attribute: 'slides-per-view' },
    peek: { type: Boolean, reflect: true },
    snap: { type: Boolean, reflect: true },
    autoplay: { type: Boolean, reflect: true },
    interval: { type: Number },
    previousLabel: { attribute: 'previous-label' },
    nextLabel: { attribute: 'next-label' },
    pickerLabel: { attribute: 'picker-label' },
    pickLabel: { attribute: 'pick-label' },
    slideLabel: { attribute: 'slide-label' },
    playLabel: { attribute: 'play-label' },
    pauseLabel: { attribute: 'pause-label' },
    count: { state: true, attribute: false },
    playing: { state: true, attribute: false },
    atStart: { state: true, attribute: false },
    atEnd: { state: true, attribute: false },
    overflowing: { state: true, attribute: false },
  };

  /**
   * Zero-based index of the current slide.
   * @attr index
   */
  declare index: number;

  /**
   * Accessible name of the carousel.
   * @attr label
   */
  declare label: string;

  /**
   * How the reader picks a slide: `tabs` (tab list), `buttons` or `none`.
   * @attr picker
   */
  declare picker: CarouselPicker;

  /**
   * Wrap from the last slide to the first and back.
   * @attr loop
   */
  declare loop: boolean;

  /**
   * `slide` (default) shows one slide at a time; `scroll` shows a
   * horizontal scroll strip of slides.
   * @attr layout
   */
  declare layout: CarouselLayout;

  /**
   * With `layout="scroll"`: how many slides fill one view. Unset (0) keeps
   * each slide at its own width.
   * @attr slides-per-view
   */
  declare slidesPerView: number;

  /**
   * With `layout="scroll"` and `slides-per-view`: leave room so part of
   * the next slide shows.
   * @attr peek
   */
  declare peek: boolean;

  /**
   * With `layout="scroll"`: snap slides to the start edge.
   * @attr snap
   */
  declare snap: boolean;

  /**
   * Rotate automatically. Off by default; see the class description.
   * @attr autoplay
   */
  declare autoplay: boolean;

  /**
   * Milliseconds each slide shows while rotating.
   * @attr interval
   */
  declare interval: number;

  /** @attr previous-label */
  declare previousLabel: string;
  /** @attr next-label */
  declare nextLabel: string;
  /** @attr picker-label */
  declare pickerLabel: string;
  /**
   * Name of a picker button; `{n}` is the slide number.
   * @attr pick-label
   */
  declare pickLabel: string;
  /**
   * Label of each slide; `{n}` is the number and `{total}` the count.
   * @attr slide-label
   */
  declare slideLabel: string;
  /** @attr play-label */
  declare playLabel: string;
  /** @attr pause-label */
  declare pauseLabel: string;

  declare private count: number;
  declare private playing: boolean;
  declare private atStart: boolean;
  declare private atEnd: boolean;
  declare private overflowing: boolean;

  readonly #locale = new LocaleDirController(this);
  #timer: ReturnType<typeof setTimeout> | undefined;
  #hovering = false;
  #swipeStart: { x: number; y: number; id: number } | undefined;
  #resize: ResizeObserver | undefined;
  #measureFrame = 0;
  /** A programmatic scroll is running: scroll events do not move `index`. */
  #steering: ReturnType<typeof setTimeout> | undefined;
  /** The last `index` change came from the reader scrolling. */
  #fromScroll = false;

  constructor() {
    super();
    this.index = 0;
    this.label = 'Carousel';
    this.picker = 'tabs';
    this.loop = false;
    this.layout = 'slide';
    this.slidesPerView = 0;
    this.peek = false;
    this.snap = false;
    this.autoplay = false;
    this.interval = 5000;
    this.previousLabel = 'Previous slide';
    this.nextLabel = 'Next slide';
    this.pickerLabel = 'Choose a slide';
    this.pickLabel = 'Go to slide {n}';
    this.slideLabel = '{n} of {total}';
    this.playLabel = 'Start automatic slide show';
    this.pauseLabel = 'Stop automatic slide show';
    this.count = 0;
    this.playing = false;
    this.atStart = true;
    this.atEnd = true;
    this.overflowing = false;
    this.addEventListener('pointerenter', this.#onEnter);
    this.addEventListener('pointerleave', this.#onLeave);
    this.addEventListener('focusin', this.#onFocusIn);
  }

  /** The slides: direct element children. */
  get slides(): HTMLElement[] {
    if (isServer) return [];
    return [...this.children].filter(
      (child): child is HTMLElement => child instanceof HTMLElement && !child.slot,
    );
  }

  /** Shows the next slide, or the next view with `layout="scroll"` (wraps only with `loop`). */
  next(): void {
    if (this.#scrolling) this.#page(1);
    else this.goTo(this.index + 1);
  }

  /** Shows the previous slide, or view with `layout="scroll"` (wraps only with `loop`). */
  previous(): void {
    if (this.#scrolling) this.#page(-1);
    else this.goTo(this.index - 1);
  }

  /** Shows slide `index` (zero-based). Wraps when `loop` is set. */
  goTo(index: number): void {
    const total = this.slides.length;
    if (total === 0) return;
    const wrapped = this.loop || this.autoplay ? (index + total) % total : index;
    this.index = Math.min(Math.max(wrapped, 0), total - 1);
  }

  /** Starts automatic rotation (needs `autoplay`, ignores reduced motion when called). */
  play(): void {
    this.playing = true;
  }

  /** Stops automatic rotation. */
  pause(): void {
    this.playing = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-roledescription', 'carousel');
    this.playing = this.autoplay && !this.#reducedMotion();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.#timer);
    clearTimeout(this.#steering);
    this.#steering = undefined;
    cancelAnimationFrame(this.#measureFrame);
    this.#measureFrame = 0;
    this.#resize?.disconnect();
    this.#resize = undefined;
  }

  get #scrolling(): boolean {
    return this.layout === 'scroll';
  }

  get #viewport(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('.viewport');
  }

  /* ------------------------------------------------------ scroll layout */

  #measure = (): void => {
    this.#measureFrame = 0;
    const viewport = this.#viewport;
    if (!viewport || !this.#scrolling) return;
    const max = viewport.scrollWidth - viewport.clientWidth;
    // RTL scroll offsets are negative; the distance from the start edge is not.
    const at = Math.abs(viewport.scrollLeft);
    this.overflowing = max > 1;
    this.atStart = at <= 1;
    this.atEnd = at >= max - 1;
    if (this.#steering === undefined) {
      const nearest = this.#slideAt(viewport, at, max);
      if (nearest !== this.index) {
        this.#fromScroll = true;
        this.index = nearest;
      }
    }
  };

  #scheduleMeasure = (): void => {
    if (!this.#measureFrame) this.#measureFrame = requestAnimationFrame(this.#measure);
  };

  /**
   * Measures now instead of in the next frame. A cold Linux WebKit can hold
   * back the first rendered frame for over a second, and requestAnimationFrame,
   * ResizeObserver and scroll events all wait for it; paging state must not.
   */
  #measureNow(): void {
    if (this.#measureFrame) cancelAnimationFrame(this.#measureFrame);
    this.#measure();
  }

  #startPadding(viewport: HTMLElement): number {
    return parseFloat(getComputedStyle(viewport).paddingInlineStart) || 0;
  }

  /** Distance from the snap edge to the slide's start edge, along the reading direction. */
  #distance(viewport: HTMLElement, slide: HTMLElement, pad: number): number {
    const view = viewport.getBoundingClientRect();
    const box = slide.getBoundingClientRect();
    return this.#locale.isRtl ? view.right - pad - box.right : box.left - view.left - pad;
  }

  /** The slide whose start edge is nearest `target` (distance from the scroll origin), from layout offsets. */
  #slideAt(viewport: HTMLElement, target: number, max: number): number {
    const slides = this.slides;
    if (slides.length === 0) return 0;
    if (this.overflowing && target >= max - 1 && target > 1) return slides.length - 1;
    const pad = this.#startPadding(viewport);
    const here = Math.abs(viewport.scrollLeft);
    let best = 0;
    let bestDistance = Infinity;
    slides.forEach((slide, i) => {
      // Where the slide sits once scrolled to `target`.
      const distance = Math.abs(this.#distance(viewport, slide, pad) + here - target);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    return best;
  }

  /** Marks the coming scroll as ours until it settles. */
  #steer(viewport: HTMLElement): void {
    clearTimeout(this.#steering);
    const settle = (): void => {
      clearTimeout(this.#steering);
      this.#steering = undefined;
      viewport.removeEventListener('scrollend', settle);
      this.#scheduleMeasure();
    };
    viewport.addEventListener('scrollend', settle, { once: true });
    this.#steering = setTimeout(settle, SCROLL_SETTLE);
  }

  #scrollToSlide(index: number): void {
    const viewport = this.#viewport;
    const slide = this.slides[index];
    if (!viewport || !slide) return;
    const distance = this.#distance(viewport, slide, this.#startPadding(viewport));
    if (Math.abs(distance) < 1) return;
    this.#steer(viewport);
    viewport.scrollBy({ left: this.#locale.isRtl ? -distance : distance });
  }

  /**
   * Scrolls about one view; wraps to the other end with `loop` or `autoplay`.
   * The paging state (edges, index) is set from the computed target right away,
   * not from scroll events, which wait for a rendered frame.
   */
  #page(direction: -1 | 1): void {
    const viewport = this.#viewport;
    if (!viewport) return;
    this.#measureNow();
    if (!this.overflowing) return;
    const rtl = this.#locale.isRtl ? -1 : 1;
    const max = viewport.scrollWidth - viewport.clientWidth;
    const at = Math.abs(viewport.scrollLeft);
    const atEdge = direction === 1 ? this.atEnd : this.atStart;
    let target: number;
    if (atEdge) {
      if (!this.loop && !this.autoplay) return;
      target = direction === 1 ? 0 : max;
    } else {
      const step = Math.max(viewport.clientWidth - this.#startPadding(viewport) * 2, 1);
      target = Math.min(Math.max(at + direction * step, 0), max);
    }
    this.#steer(viewport);
    viewport.scrollTo({ left: target * rtl });
    this.atStart = target <= 1;
    this.atEnd = target >= max - 1;
    const nearest = this.#slideAt(viewport, target, max);
    if (nearest !== this.index) {
      this.#fromScroll = true;
      this.index = nearest;
    }
  }

  #reducedMotion(): boolean {
    return !isServer && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  #onEnter = (): void => {
    this.#hovering = true;
    this.#schedule();
  };

  #onLeave = (): void => {
    this.#hovering = false;
    this.#schedule();
  };

  /** Keyboard focus stops rotation until the reader asks for it again. */
  #onFocusIn = (event: FocusEvent): void => {
    const origin = event.composedPath()[0];
    if (this.playing && origin instanceof Element && origin.matches(':focus-visible')) {
      this.playing = false;
      // Cancel now: the pending tick must not fire before the update re-schedules.
      clearTimeout(this.#timer);
    }
  };

  #schedule(): void {
    clearTimeout(this.#timer);
    if (isServer || !this.autoplay || !this.playing || this.#hovering) return;
    if (this.slides.length < 2) return;
    this.#timer = setTimeout(
      () => {
        if (this.playing && !this.#hovering) this.next();
      },
      Math.max(1000, this.interval),
    );
  }

  #syncSlides(updateCount = false, fade = false): void {
    const slides = this.slides;
    const total = slides.length;
    const tabs = this.picker === 'tabs';
    const all = this.#scrolling;
    slides.forEach((slide, i) => {
      const active = i === this.index;
      slide.hidden = !all && !active;
      slide.toggleAttribute('data-und-active', active);
      // Fade only when the slide changes, never on first render (contrast checks, no flash).
      slide.toggleAttribute('data-und-fade', !all && active && fade);
      slide.toggleAttribute('inert', !all && !active);
      slide.setAttribute('role', tabs ? 'tabpanel' : 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute(
        'aria-label',
        this.slideLabel.replaceAll('{n}', String(i + 1)).replaceAll('{total}', String(total)),
      );
    });
    if (updateCount && this.count !== total) this.count = total;
    if (all) this.#scheduleMeasure();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('autoplay')) {
      this.playing = this.autoplay && !this.#reducedMotion();
    }
    const total = this.slides.length;
    if (total > 0 && (this.index < 0 || this.index >= total || !Number.isFinite(this.index))) {
      this.index = Number.isFinite(this.index) ? Math.min(Math.max(this.index, 0), total - 1) : 0;
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    const total = this.slides.length;
    const viewport = this.#viewport;
    if (viewport && (changed.has('layout') || changed.has('slidesPerView'))) {
      if (this.#scrolling && !isServer) {
        this.#resize ??= new ResizeObserver(this.#scheduleMeasure);
        this.#resize.observe(viewport);
      } else {
        this.#resize?.disconnect();
        this.#resize = undefined;
      }
      const perView = Number.isFinite(this.slidesPerView) ? Math.max(this.slidesPerView, 1) : 1;
      // CSSOM, not a style attribute string: slides read it for their width.
      viewport.style.setProperty('--_und-per-view', String(perView));
    }
    // Layout is available now; do not wait for a frame to know the edges. After
    // this update: setting state inside `updated` would re-render in the same cycle.
    if (this.#scrolling && !isServer) queueMicrotask(() => this.#measureNow());
    this.#syncSlides(false, changed.has('index') && changed.get('index') !== undefined);
    if (
      this.#scrolling &&
      changed.has('index') &&
      changed.get('index') !== undefined &&
      !this.#fromScroll
    ) {
      this.#scrollToSlide(this.index);
    }
    this.#fromScroll = false;
    this.setAttribute('aria-label', this.label);
    if (changed.has('index') && changed.get('index') !== undefined) {
      this.emit<CarouselChangeDetail>('und-slide-change', { index: this.index, count: total });
    }
    this.#schedule();
  }

  /* ------------------------------------------------------------- swipe */

  #onPointerDown = (event: PointerEvent): void => {
    if (this.#scrolling) return;
    if (event.pointerType === 'mouse' || !event.isPrimary) return;
    this.#swipeStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
  };

  #onPointerUp = (event: PointerEvent): void => {
    const start = this.#swipeStart;
    this.#swipeStart = undefined;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    // Swiping toward the start edge reveals the next slide.
    const forward = this.#locale.isRtl ? dx > 0 : dx < 0;
    if (forward) this.next();
    else this.previous();
  };

  #onPointerCancel = (): void => {
    this.#swipeStart = undefined;
  };

  /* --------------------------------------------------------- keyboard */

  #onTabKeydown = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const rtl = this.#locale.isRtl;
    const total = this.slides.length;
    let target: number;
    if (event.key === 'ArrowRight') target = this.index + (rtl ? -1 : 1);
    else if (event.key === 'ArrowLeft') target = this.index + (rtl ? 1 : -1);
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = total - 1;
    else return;
    event.preventDefault();
    this.goTo((target + total) % total);
    void this.updateComplete.then(() => {
      this.renderRoot.querySelector<HTMLElement>('[role="tab"][tabindex="0"]')?.focus();
    });
  };

  #step(direction: -1 | 1): void {
    if (direction === 1) this.next();
    else this.previous();
  }

  #canStep(direction: -1 | 1): boolean {
    if (this.#scrolling) {
      if (!this.overflowing) return false;
      if (this.loop || this.autoplay) return true;
      return direction === 1 ? !this.atEnd : !this.atStart;
    }
    if (this.loop || this.autoplay) return this.slides.length > 1;
    const target = this.index + direction;
    return target >= 0 && target < this.slides.length;
  }

  #number(n: number): string {
    try {
      return new Intl.NumberFormat(this.#locale.lang || undefined).format(n);
    } catch {
      return String(n);
    }
  }

  #renderPicker(total: number): TemplateResult | typeof nothing {
    if (this.picker === 'none' || total < 2) return nothing;
    const dots = Array.from({ length: total }, (_, i) => i);
    const name = (i: number): string => this.pickLabel.replaceAll('{n}', this.#number(i + 1));
    return this.picker === 'tabs'
      ? html`<div
          class="picker"
          part="picker"
          role="tablist"
          aria-label=${this.pickerLabel}
          @keydown=${this.#onTabKeydown}
        >
          ${dots.map(
            (i) =>
              html`<button
                class="dot"
                part="dot"
                type="button"
                role="tab"
                aria-label=${name(i)}
                aria-selected=${i === this.index ? 'true' : 'false'}
                tabindex=${i === this.index ? '0' : '-1'}
                @click=${() => this.goTo(i)}
              ></button>`,
          )}
        </div>`
      : html`<div class="picker" part="picker" role="group" aria-label=${this.pickerLabel}>
          ${dots.map(
            (i) =>
              html`<button
                class="dot"
                part="dot"
                type="button"
                aria-label=${name(i)}
                aria-current=${i === this.index ? 'true' : 'false'}
                @click=${() => this.goTo(i)}
              ></button>`,
          )}
        </div>`;
  }

  protected override render(): TemplateResult {
    const total = this.slides.length;
    const rotating = this.autoplay && this.playing;
    const arrow = (direction: -1 | 1, label: string): TemplateResult =>
      html`<button
        class="step ${direction === -1 ? 'step-start' : 'step-end'}"
        part=${direction === -1 ? 'previous' : 'next'}
        type="button"
        aria-label=${label}
        aria-disabled=${this.#canStep(direction) ? nothing : 'true'}
        @click=${() => {
          if (this.#canStep(direction)) this.#step(direction);
        }}
      >
        ${
          direction === -1
            ? svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>`
            : svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>`
        }
      </button>`;
    const scrolling = this.#scrolling;
    const picker = this.#renderPicker(total);
    return html`<div class="rotation ${this.autoplay ? 'has-rotation' : ''}" part="rotation">
        <button
          class="rotate"
          type="button"
          aria-label=${rotating ? this.pauseLabel : this.playLabel}
          @click=${() => (this.playing = !this.playing)}
        >
          ${
            rotating
              ? svg`<svg viewBox="0 0 24 24" aria-hidden="true"><rect class="fill" x="6" y="5" width="4" height="14" rx="1"></rect><rect class="fill" x="14" y="5" width="4" height="14" rx="1"></rect></svg>`
              : svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M8 5v14l11-7z"></path></svg>`
          }
        </button>
      </div>
      <div class="stage">
        <div
          class=${['viewport', scrolling && this.slidesPerView >= 1 && 'per-view', scrolling && !this.atStart && 'fade-start', scrolling && !this.atEnd && 'fade-end'].filter(Boolean).join(' ')}
          part="viewport"
          role=${scrolling && this.overflowing ? 'group' : nothing}
          aria-label=${scrolling && this.overflowing ? this.label : nothing}
          tabindex=${scrolling && this.overflowing ? '0' : nothing}
          aria-live=${rotating || scrolling ? 'off' : 'polite'}
          aria-atomic="false"
          @scroll=${scrolling ? this.#scheduleMeasure : nothing}
          @pointerdown=${this.#onPointerDown}
          @pointerup=${this.#onPointerUp}
          @pointercancel=${this.#onPointerCancel}
        >
          <slot
            @slotchange=${() => {
              this.#syncSlides(true);
              if (this.#scrolling) this.#measureNow();
            }}
          ></slot>
        </div>
        ${total > 1 ? arrow(-1, this.previousLabel) : nothing}
        ${total > 1 ? arrow(1, this.nextLabel) : nothing}
      </div>
      <div class="controls ${picker === nothing ? 'is-empty' : ''}" part="controls">
        ${picker}
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-carousel': UndCarousel;
  }
}
