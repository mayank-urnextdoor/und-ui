import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';

export type TimestampMode = 'absolute' | 'relative';
export type TimestampFormat = 'datetime' | 'date' | 'time';
export type TimestampStyle = 'full' | 'long' | 'medium' | 'short';
export type TimestampRelativeStyle = 'long' | 'short' | 'narrow';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Units for relative text, largest first, with the length of one unit. */
const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * DAY],
  ['month', 30 * DAY],
  ['week', 7 * DAY],
  ['day', DAY],
  ['hour', HOUR],
  ['minute', MINUTE],
  ['second', SECOND],
];

/** How long until the relative text can change, from the age of the time. */
function nextTickDelay(ageMs: number): number {
  const age = Math.abs(ageMs);
  if (age < MINUTE) return 10 * SECOND;
  if (age < HOUR) return 30 * SECOND;
  if (age < DAY) return 5 * MINUTE;
  return HOUR;
}

/**
 * A date and time in a real `time` element, formatted for the reader's
 * language with `Intl.DateTimeFormat` (absolute) or `Intl.RelativeTimeFormat`
 * ("3 hours ago", relative). The language is the `lang` of the page or of an
 * ancestor, or the `locale` attribute. In relative mode the text refreshes on
 * a timer that only runs while the element is connected, the tab is visible
 * and the element is in the viewport; the change is not announced.
 *
 * Give `datetime` an ISO 8601 string (with an offset, such as
 * `2026-12-02T09:30:00+05:30`), a `Date` or epoch milliseconds. The element's
 * own text is shown when `datetime` is missing or invalid.
 *
 * @summary A formatted date and time in a time element.
 * @tag und-timestamp
 *
 * @slot - Fallback text shown when `datetime` is missing or invalid.
 *
 * @csspart time - The `time` element.
 *
 * @cssprop [--und-timestamp-color] - Text color.
 */
export class UndTimestamp extends UndElement {
  static override tagName = 'und-timestamp';

  static override properties = {
    datetime: {},
    mode: { reflect: true },
    format: {},
    dateStyle: { attribute: 'date-style' },
    timeStyle: { attribute: 'time-style' },
    relativeStyle: { attribute: 'relative-style' },
    numeric: {},
    timeZone: { attribute: 'time-zone' },
    locale: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline;
      }

      :host([hidden]) {
        display: none;
      }

      time {
        color: var(--und-timestamp-color, inherit);
        font-variant-numeric: tabular-nums;
      }
    }
  `;

  /**
   * The moment: an ISO 8601 string, a `Date` or epoch milliseconds.
   * @attr datetime
   */
  declare datetime: string | number | Date | undefined;

  /**
   * `absolute` writes the date and time, `relative` writes "3 hours ago" and
   * keeps it current while the element is visible.
   * @attr mode
   */
  declare mode: TimestampMode;

  /**
   * What an absolute timestamp shows.
   * @attr format
   */
  declare format: TimestampFormat;

  /**
   * `Intl.DateTimeFormat` date style (default `medium`).
   * @attr date-style
   */
  declare dateStyle: TimestampStyle | undefined;

  /**
   * `Intl.DateTimeFormat` time style (default `short`).
   * @attr time-style
   */
  declare timeStyle: TimestampStyle | undefined;

  /**
   * Width of relative text ("3 hours ago", "3 hr. ago", "3h ago").
   * @attr relative-style
   */
  declare relativeStyle: TimestampRelativeStyle;

  /**
   * `auto` says "yesterday" and "now"; `always` says "1 day ago" and "0 seconds ago".
   * @attr numeric
   */
  declare numeric: 'auto' | 'always';

  /**
   * IANA time zone for absolute text (`Asia/Kolkata`). Default: the viewer's.
   * @attr time-zone
   */
  declare timeZone: string | undefined;

  /**
   * BCP 47 language tag. Default: the `lang` of the page or an ancestor.
   * @attr locale
   */
  declare locale: string | undefined;

  #locale = new LocaleDirController(this);
  #timer: ReturnType<typeof setTimeout> | undefined;
  #inView = true;
  #observer: IntersectionObserver | undefined;

  constructor() {
    super();
    this.mode = 'absolute';
    this.format = 'datetime';
    this.relativeStyle = 'long';
    this.numeric = 'auto';
  }

  /** The moment as a Date, or `undefined` when it is missing or invalid. */
  get date(): Date | undefined {
    const value = this.datetime;
    if (value === undefined || value === null || value === '') return undefined;
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    document.addEventListener('visibilitychange', this.#onVisibility);
    if (typeof IntersectionObserver === 'function') {
      this.#observer = new IntersectionObserver((entries) => {
        const entry = entries[entries.length - 1];
        if (entry) this.#setInView(entry.isIntersecting);
      });
      this.#observer.observe(this);
    }
    this.#schedule();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('visibilitychange', this.#onVisibility);
    this.#observer?.disconnect();
    this.#observer = undefined;
    this.#stop();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('mode') || changed.has('datetime')) this.#schedule();
  }

  #stop(): void {
    clearTimeout(this.#timer);
    this.#timer = undefined;
  }

  /** Runs only for a connected, visible, in-view relative timestamp. */
  #schedule(): void {
    this.#stop();
    const date = this.date;
    if (isServer || !this.isConnected || this.mode !== 'relative' || !date) return;
    if (document.visibilityState === 'hidden' || !this.#inView) return;
    this.#timer = setTimeout(
      () => {
        this.requestUpdate();
        this.#schedule();
      },
      nextTickDelay(Date.now() - date.getTime()),
    );
  }

  #setInView(inView: boolean): void {
    if (inView === this.#inView) return;
    this.#inView = inView;
    if (inView) this.requestUpdate();
    this.#schedule();
  }

  #onVisibility = (): void => {
    if (document.visibilityState === 'visible') this.requestUpdate();
    this.#schedule();
  };

  /** The text for the current moment. */
  #text(date: Date): string {
    const lang = this.locale || this.#locale.lang || undefined;
    try {
      if (this.mode === 'relative') {
        const diff = date.getTime() - Date.now();
        const [unit, size] =
          UNITS.find(([, ms]) => Math.abs(diff) >= ms) ?? (['second', SECOND] as const);
        const value = Math.trunc(diff / size);
        const rtf = new Intl.RelativeTimeFormat(lang, {
          numeric: this.numeric,
          style: this.relativeStyle,
        });
        // Under five seconds it is simply "now".
        return Math.abs(diff) < 5 * SECOND ? rtf.format(0, 'second') : rtf.format(value, unit);
      }
      const dateStyle = this.dateStyle ?? 'medium';
      const timeStyle = this.timeStyle ?? 'short';
      const options: Intl.DateTimeFormatOptions = { timeZone: this.timeZone };
      if (this.format !== 'time') options.dateStyle = dateStyle;
      if (this.format !== 'date') options.timeStyle = timeStyle;
      return new Intl.DateTimeFormat(lang, options).format(date);
    } catch {
      // An invalid `locale` or `time-zone`: fall back to the ISO text.
      return date.toISOString();
    }
  }

  protected override render(): TemplateResult {
    const date = this.date;
    if (!date) return html`<slot></slot>`;
    return html`<time part="time" datetime=${date.toISOString()}>${this.#text(date)}</time>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-timestamp': UndTimestamp;
  }
}
