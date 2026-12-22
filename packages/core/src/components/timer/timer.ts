import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';
import { timerStyles } from './timer.styles.js';

export type TimerMode = 'elapsed' | 'countdown';
/** `digital` is 05:09 or 01:05:09; `clock` is 5:09 or 1:05:09; `elapsed` is 5m 09s or 1h 05m. */
export type TimerFormat = 'digital' | 'clock' | 'elapsed';

export interface TimerTickDetail {
  /** Whole seconds elapsed. */
  elapsed: number;
  /** Whole seconds left (countdown), or `null` when counting up. */
  remaining: number | null;
}

const TICK_MS = 250;

/**
 * Counts up (`elapsed`) or down (`countdown`). The host has `role="timer"`,
 * which is not a live region, so assistive technology does not read every
 * second. Opt in to spoken updates with `announce-every` (seconds); a
 * countdown always announces once when it reaches zero. Time is measured with
 * `performance.now()`, so background throttling does not drift it.
 *
 * @summary An elapsed-time or countdown timer with start, pause and reset.
 * @tag und-timer
 *
 * @fires {CustomEvent<TimerTickDetail>} und-tick - The displayed second changed.
 * @fires {CustomEvent} und-complete - A countdown reached zero.
 *
 * @csspart time - The `<time>` element.
 *
 * @cssprop [--und-timer-font-size] - Font size.
 * @cssprop [--und-timer-font-weight] - Font weight.
 */
export class UndTimer extends UndElement {
  static override tagName = 'und-timer';
  static override styles = timerStyles;

  static override properties = {
    mode: { reflect: true },
    duration: { type: Number },
    startTime: { attribute: 'start-time' },
    format: { reflect: true },
    autostart: { type: Boolean },
    label: {},
    completeLabel: { attribute: 'complete-label' },
    announceEvery: { type: Number, attribute: 'announce-every' },
    running: { state: true, attribute: false },
    shown: { state: true, attribute: false },
  };

  /**
   * `elapsed` counts up from zero; `countdown` counts down from `duration`.
   * @attr mode
   */
  declare mode: TimerMode;

  /**
   * Countdown length in seconds.
   * @attr duration
   */
  declare duration: number;

  /**
   * Counts up from this moment (an ISO 8601 string or epoch milliseconds) and
   * starts on its own, so `elapsed` shows the time since then.
   * @attr start-time
   */
  declare startTime: string | undefined;

  /**
   * Text format: `digital` (default, `05:09`), `clock` (`5:09`, `1:05:09`) or
   * `elapsed` (`5m 09s`, `1h 05m`).
   * @attr format
   */
  declare format: TimerFormat;

  /**
   * Starts when connected.
   * @attr autostart
   */
  declare autostart: boolean;

  /**
   * Accessible name.
   * @attr label
   */
  declare label: string;

  /**
   * Announced when a countdown reaches zero.
   * @attr complete-label
   */
  declare completeLabel: string;

  /**
   * Speak the time every this many seconds while running (0 never).
   * @attr announce-every
   */
  declare announceEvery: number;

  declare private running: boolean;
  declare private shown: number;

  #accumulated = 0;
  #startedAt: number | null = null;
  #interval: ReturnType<typeof setInterval> | undefined;
  #lastAnnounced = -1;
  readonly #locale = new LocaleDirController(this);

  constructor() {
    super();
    this.mode = 'elapsed';
    this.duration = 0;
    this.format = 'digital';
    this.autostart = false;
    this.label = 'Timer';
    this.completeLabel = 'Time is up';
    this.announceEvery = 0;
    this.running = false;
    this.shown = 0;
  }

  /** Whether the timer is running. */
  get isRunning(): boolean {
    return this.running;
  }

  /** Milliseconds elapsed so far. */
  get elapsedMs(): number {
    const live = this.#startedAt === null ? 0 : performance.now() - this.#startedAt;
    return this.#accumulated + live;
  }

  /** Starts or resumes. A finished countdown must be reset first. */
  start(): void {
    if (isServer || this.running || this.#finished()) return;
    this.#startedAt = performance.now();
    this.running = true;
    this.#interval = setInterval(this.#tick, TICK_MS);
    this.#tick();
  }

  /** Pauses, keeping the time. */
  pause(): void {
    if (!this.running) return;
    this.#accumulated = this.elapsedMs;
    this.#startedAt = null;
    this.#stopInterval();
    this.running = false;
    this.#refresh();
  }

  /** Stops and returns to the start (zero, or the full countdown). */
  reset(): void {
    this.#stopInterval();
    this.#accumulated = 0;
    this.#startedAt = null;
    this.running = false;
    this.#lastAnnounced = -1;
    this.removeAttribute('data-complete');
    this.#refresh();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'timer');
    if (this.autostart && !this.running && this.elapsedMs === 0) this.start();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    // Keep the accumulated time but stop the clock while detached.
    if (this.running) this.pause();
  }

  #finished(): boolean {
    return this.mode === 'countdown' && this.elapsedMs >= this.duration * 1000;
  }

  #stopInterval(): void {
    if (this.#interval !== undefined) clearInterval(this.#interval);
    this.#interval = undefined;
  }

  #seconds(): number {
    return this.mode === 'countdown'
      ? Math.max(0, Math.ceil(this.duration - this.elapsedMs / 1000))
      : Math.floor(this.elapsedMs / 1000);
  }

  #refresh(): void {
    const next = this.#seconds();
    if (next !== this.shown) this.shown = next;
  }

  #tick = (): void => {
    const before = this.shown;
    this.#refresh();
    const seconds = this.shown;
    if (seconds !== before) {
      this.emit<TimerTickDetail>('und-tick', {
        elapsed: Math.floor(this.elapsedMs / 1000),
        remaining: this.mode === 'countdown' ? seconds : null,
      });
    }
    if (this.mode === 'countdown' && this.#finished()) {
      this.#accumulated = this.duration * 1000;
      this.#startedAt = null;
      this.#stopInterval();
      this.running = false;
      this.shown = 0;
      this.setAttribute('data-complete', '');
      this.emit('und-complete');
      void announce(this.completeLabel);
      return;
    }
    const every = this.announceEvery;
    if (every > 0 && seconds !== this.#lastAnnounced && seconds % every === 0 && seconds !== 0) {
      this.#lastAnnounced = seconds;
      void announce(this.#format(seconds));
    }
  };

  #format(totalSeconds: number): string {
    let nf: Intl.NumberFormat;
    try {
      nf = new Intl.NumberFormat(this.#locale.lang || undefined, {
        minimumIntegerDigits: 2,
        useGrouping: false,
      });
    } catch {
      nf = new Intl.NumberFormat(undefined, { minimumIntegerDigits: 2, useGrouping: false });
    }
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    if (this.format === 'clock') {
      return h > 0
        ? `${String(h)}:${nf.format(m)}:${nf.format(s)}`
        : `${String(m)}:${nf.format(s)}`;
    }
    if (this.format === 'elapsed') {
      if (h > 0) return `${String(h)}h ${nf.format(m)}m`;
      return m > 0 ? `${String(m)}m ${nf.format(s)}s` : `${String(s)}s`;
    }
    const mmss = `${nf.format(m)}:${nf.format(s)}`;
    return h > 0 ? `${nf.format(h)}:${mmss}` : mmss;
  }

  #iso(totalSeconds: number): string {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `PT${String(h)}H${String(m)}M${String(s)}S`;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('startTime') && this.startTime !== undefined && this.startTime !== '') {
      const parsed = /^\d+$/.test(this.startTime)
        ? Number(this.startTime)
        : Date.parse(this.startTime);
      if (Number.isFinite(parsed)) {
        this.#accumulated = Math.max(0, Date.now() - parsed);
        this.shown = this.#seconds();
        if (!this.running && !isServer) this.start();
      }
    }
    if ((changed.has('mode') || changed.has('duration')) && !this.running) {
      this.shown = this.#seconds();
    }
  }

  protected override updated(): void {
    this.setAttribute('aria-label', this.label);
  }

  protected override render(): TemplateResult {
    return html`<time part="time" datetime=${this.#iso(this.shown)}
      >${this.#format(this.shown)}</time
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-timer': UndTimer;
  }
}
