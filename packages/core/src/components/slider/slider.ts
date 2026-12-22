import type { PropertyValues } from 'lit';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import { createPart } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { sliderStyles } from './slider.styles.js';

/** Approximate half thumb size, so a track click lands where the thumb centre would. */
const THUMB_INSET = 10;

/**
 * A slider for one value, or a range with two thumbs (`range`). Every thumb
 * is a native `<input type="range">` in the light DOM, so screen-reader
 * swipe gestures on iOS and Android, form submission and reset are native.
 * Keys follow the APG slider pattern: arrows ±step (Left/Right mirrored in
 * RTL), PageUp/PageDown ±large step, Home/End to min/max. Clicking the track
 * moves the nearest thumb, so dragging is never required (WCAG 2.5.7).
 *
 * In range mode both inputs submit under `name` (start first); read them with
 * `formData.getAll(name)`.
 *
 * @summary A slider for a value or a range, with Intl-formatted value text.
 * @tag und-slider
 *
 * @fires {InputEvent} input - Native `input` from the moving thumb, continuously while it moves.
 * @fires {Event} change - Native `change` when the user commits a value.
 *
 * @cssprop [--und-slider-thumb-size] - Thumb size (fine pointers).
 * @cssprop [--und-slider-thumb-size-coarse] - Thumb size on touch screens.
 * @cssprop [--und-slider-track-size] - Track thickness.
 * @cssprop [--und-slider-track-bg] - Colour of the unfilled track.
 */
export class UndSlider extends UndFieldElement {
  static override tagName = 'und-slider';
  static override lightStyles = [fieldStyles, errorSummaryStyles, sliderStyles];

  static override properties = {
    value: { type: Number },
    valueEnd: { type: Number, attribute: 'value-end' },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    largeStep: { type: Number, attribute: 'large-step' },
    range: { type: Boolean, reflect: true },
    startLabel: { attribute: 'start-label' },
    endLabel: { attribute: 'end-label' },
    formatOptions: { attribute: false },
    valueText: { attribute: false },
    valueDisplay: { attribute: 'value-display', reflect: true },
    unit: {},
    marks: {},
  };

  /**
   * `text` shows the formatted value after the track (`none`, the default, shows nothing).
   * @attr value-display
   */
  declare valueDisplay: 'none' | 'text';

  /**
   * Unit for the shown and announced value, as an `Intl.NumberFormat` unit
   * (`percent`, `fahrenheit`, `kilobyte`): "72°F". Ignored when `formatOptions` is set.
   * @attr unit
   */
  declare unit: string | undefined;

  /**
   * Tick marks along the track: comma-separated values, each optionally
   * `value:label` (`0,25,50,75,100` labels each tick with its value; `0:Low,100:High`).
   * @attr marks
   */
  declare marks: string | undefined;

  /**
   * The value (single mode) or the start of the range (range mode).
   * @attr value
   */
  declare value: number;

  /**
   * The end of the range (range mode). Defaults to `max`.
   * @attr value-end
   */
  declare valueEnd: number | undefined;

  /**
   * Smallest value.
   * @attr min
   */
  declare min: number;

  /**
   * Largest value.
   * @attr max
   */
  declare max: number;

  /**
   * Granularity of the value (arrow keys move one step).
   * @attr step
   */
  declare step: number;

  /**
   * Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`.
   * @attr large-step
   */
  declare largeStep: number | undefined;

  /**
   * Two thumbs: `value` is the start and `value-end` the end of the range.
   * @attr range
   */
  declare range: boolean;

  /**
   * Accessible name suffix of the start thumb in range mode.
   * @attr start-label
   */
  declare startLabel: string;

  /**
   * Accessible name suffix of the end thumb in range mode.
   * @attr end-label
   */
  declare endLabel: string;

  /**
   * `Intl.NumberFormat` options for `aria-valuetext`, in the element's
   * language, for example `{ style: 'currency', currency: 'INR' }` gives
   * "₹1,50,000" in `en-IN`.
   */
  declare formatOptions: Intl.NumberFormatOptions | undefined;

  /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
  declare valueText: ((value: number) => string) | undefined;

  readonly #locale = new LocaleDirController(this);
  #track: HTMLElement | undefined;
  #output: HTMLElement | undefined;
  #marks: HTMLElement | undefined;
  #end: HTMLInputElement | undefined;
  #startName: HTMLElement | undefined;
  #endName: HTMLElement | undefined;

  constructor() {
    super();
    this.value = 0;
    this.min = 0;
    this.max = 100;
    this.step = 1;
    this.range = false;
    this.startLabel = 'Minimum';
    this.endLabel = 'Maximum';
    this.valueDisplay = 'none';
  }

  /** The start (or only) native range input. */
  get input(): HTMLInputElement | undefined {
    return this.control as HTMLInputElement | undefined;
  }

  /** The end-thumb input in range mode. */
  get inputEnd(): HTMLInputElement | undefined {
    return this.range ? this.#end : undefined;
  }

  protected override createControl(): NativeControl {
    const input = createPart('input', 'und-slider__input', 'control');
    input.type = 'range';
    return input;
  }

  protected override assemble(parts: FieldParts): void {
    const start = parts.control as HTMLInputElement;
    const end = createPart('input', 'und-slider__input', 'control-end');
    end.type = 'range';
    end.id = `${this.baseId}-control-end`;
    this.#end = end;
    const track = createPart('div', 'und-slider', 'track');
    this.#track = track;
    track.append(start);
    this.#startName = createPart('span', 'und-slider__thumb-name', 'start-name');
    this.#startName.id = `${this.baseId}-start-name`;
    this.#startName.hidden = true;
    this.#endName = createPart('span', 'und-slider__thumb-name', 'end-name');
    this.#endName.id = `${this.baseId}-end-name`;
    this.#endName.hidden = true;
    const marks = createPart('div', 'und-slider__marks', 'marks');
    marks.setAttribute('aria-hidden', 'true');
    marks.hidden = true;
    track.append(marks);
    this.#marks = marks;
    const row = createPart('div', 'und-slider__row', 'row');
    const output = createPart('span', 'und-slider__value', 'value');
    output.setAttribute('aria-hidden', 'true');
    output.hidden = true;
    this.#output = output;
    row.append(track, output);
    const field = createPart('div', 'und-field', 'field');
    field.append(parts.label, parts.description, row, parts.error, this.#startName, this.#endName);
    this.prepend(field);
    for (const input of [start, end]) {
      input.addEventListener('input', this.#onNativeInput);
      input.addEventListener('keydown', this.#onKeydown);
    }
    track.addEventListener('pointerdown', this.#onTrackPointerDown);
  }

  protected override resetControl(): void {
    const start = this.input;
    if (!start || !this.#end) return;
    start.value = start.defaultValue;
    this.#end.value = this.#end.defaultValue;
    this.value = start.valueAsNumber;
    if (this.range) this.valueEnd = this.#end.valueAsNumber;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    super.willUpdate(changed);
    const min = this.#min;
    const max = this.#max;
    this.value = this.#snap(this.value);
    if (this.range) {
      this.valueEnd = this.#snap(this.valueEnd ?? max);
      if (this.value > this.valueEnd) this.value = this.valueEnd;
    }
    if (this.value < min) this.value = min;
  }

  protected override updated(changed: PropertyValues<this>): void {
    const start = this.input;
    const end = this.#end;
    const track = this.#track;
    if (start && end && track) {
      const first = !start.hasAttribute('min');
      for (const input of [start, end]) {
        input.min = String(this.#min);
        input.max = String(this.#max);
        input.step = String(this.#stepSize);
      }
      start.value = String(this.value);
      if (this.range) {
        if (!end.isConnected) track.append(end);
        end.value = String(this.valueEnd);
        end.disabled = this.disabled;
        if (this.name) end.name = this.name;
        else end.removeAttribute('name');
      } else {
        end.remove();
      }
      if (first) {
        start.defaultValue = start.value;
        end.defaultValue = end.value;
      }
      track.classList.toggle('und-slider--range', this.range);
      this.#updateVisuals();
      this.#updateMarks();
      this.#updateOutput();
    }
    super.updated(changed);
    this.#updateNames();
  }

  get #min(): number {
    return Number.isFinite(this.min) ? this.min : 0;
  }

  get #max(): number {
    const max = Number.isFinite(this.max) ? this.max : 100;
    return Math.max(max, this.#min);
  }

  get #stepSize(): number {
    return Number.isFinite(this.step) && this.step > 0 ? this.step : 1;
  }

  get #largeStepSize(): number {
    const large = this.largeStep;
    if (large !== undefined && Number.isFinite(large) && large > 0) return large;
    const step = this.#stepSize;
    return Math.max(step, Math.round((this.#max - this.#min) / 10 / step) * step);
  }

  /** Clamps to [min, max] and snaps to the step grid (without float noise). */
  #snap(value: number): number {
    const min = this.#min;
    const step = this.#stepSize;
    const base = Number.isFinite(value) ? value : min;
    const snapped = min + Math.round((base - min) / step) * step;
    const decimals = (String(step).split('.')[1] ?? '').length;
    const fixed = Number(snapped.toFixed(Math.min(decimals + 2, 20)));
    return Math.min(this.#max, Math.max(min, fixed));
  }

  #format(value: number): string | undefined {
    if (this.valueText) return this.valueText(value);
    const options: Intl.NumberFormatOptions | undefined =
      this.formatOptions ?? (this.unit ? { style: 'unit', unit: this.unit } : undefined);
    if (!options) return undefined;
    try {
      return new Intl.NumberFormat(this.#locale.lang || undefined, options).format(value);
    } catch {
      return String(value);
    }
  }

  #updateVisuals(): void {
    const track = this.#track;
    const start = this.input;
    if (!track || !start) return;
    const span = this.#max - this.#min || 1;
    const ratio = (value: number): string => String((value - this.#min) / span);
    track.style.setProperty('--und-slider-start', this.range ? ratio(this.value) : '0');
    track.style.setProperty(
      '--und-slider-end',
      ratio(this.range ? (this.valueEnd ?? this.#max) : this.value),
    );
    // When the thumbs meet near the end, keep the start thumb reachable.
    start.style.zIndex = this.range && this.value > this.#min + span / 2 ? '2' : '';
    const texts: [HTMLInputElement | undefined, number][] = [[start, this.value]];
    if (this.range) texts.push([this.#end, this.valueEnd ?? this.#max]);
    for (const [input, value] of texts) {
      const text = this.#format(value);
      if (text === undefined) input?.removeAttribute('aria-valuetext');
      else input?.setAttribute('aria-valuetext', text);
    }
  }

  #updateOutput(): void {
    const output = this.#output;
    if (!output) return;
    const show = this.valueDisplay === 'text';
    output.hidden = !show;
    if (!show) return;
    const text = (value: number): string => this.#format(value) ?? String(value);
    output.textContent = this.range
      ? `${text(this.value)} – ${text(this.valueEnd ?? this.#max)}`
      : text(this.value);
  }

  #updateMarks(): void {
    const holder = this.#marks;
    const track = this.#track;
    if (!holder || !track) return;
    const marks = (this.marks ?? '')
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((entry) => {
        const [raw = '', ...rest] = entry.split(':');
        const value = Number(raw);
        return { value, label: rest.length > 0 ? rest.join(':') : raw };
      })
      .filter((mark) => Number.isFinite(mark.value));
    holder.hidden = marks.length === 0;
    track.classList.toggle('und-slider--marks', marks.length > 0);
    holder.replaceChildren();
    const span = this.#max - this.#min || 1;
    const low = this.range ? this.value : this.#min;
    const high = this.range ? (this.valueEnd ?? this.#max) : this.value;
    for (const mark of marks) {
      const tick = createPart('span', 'und-slider__mark', 'mark');
      const at = Math.min(1, Math.max(0, (mark.value - this.#min) / span));
      tick.style.setProperty('--_at', String(at));
      tick.classList.toggle('und-slider__mark--active', mark.value >= low && mark.value <= high);
      const label = createPart('span', 'und-slider__mark-label', 'mark-label');
      label.textContent = mark.label;
      tick.append(label);
      holder.append(tick);
    }
  }

  /** Range mode: each thumb is named "<label> <Minimum|Maximum>". */
  #updateNames(): void {
    const start = this.input;
    const end = this.#end;
    const label = this.labelEl;
    if (!start || !end || !label || !this.#startName || !this.#endName) return;
    this.#startName.textContent = this.startLabel;
    this.#endName.textContent = this.endLabel;
    if (!this.range) {
      start.removeAttribute('aria-labelledby');
      return;
    }
    const labelId = label.hidden ? '' : label.id;
    start.setAttribute('aria-labelledby', `${labelId} ${this.#startName.id}`.trim());
    end.setAttribute('aria-labelledby', `${labelId} ${this.#endName.id}`.trim());
    const describedBy = start.getAttribute('aria-describedby');
    if (describedBy) end.setAttribute('aria-describedby', describedBy);
    else end.removeAttribute('aria-describedby');
  }

  /** Commits a new value for one thumb and fires `input` and `change`. */
  #commit(input: HTMLInputElement, value: number): void {
    const isEnd = input === this.#end;
    let next = this.#snap(value);
    if (this.range) {
      if (isEnd) next = Math.max(next, this.value);
      else next = Math.min(next, this.valueEnd ?? this.#max);
    }
    const current = isEnd ? this.valueEnd : this.value;
    if (next === current) return;
    input.value = String(next);
    if (isEnd) this.valueEnd = next;
    else this.value = next;
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** Native changes (pointer drag, screen-reader gestures). */
  #onNativeInput = (event: Event): void => {
    if (!event.isTrusted) return;
    const input = event.target as HTMLInputElement;
    const isEnd = input === this.#end;
    let next = input.valueAsNumber;
    if (this.range) {
      if (isEnd && next < this.value) next = this.value;
      if (!isEnd && next > (this.valueEnd ?? this.#max)) next = this.valueEnd ?? this.#max;
      if (next !== input.valueAsNumber) input.value = String(next);
    }
    if (isEnd) this.valueEnd = next;
    else this.value = next;
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const input = event.target as HTMLInputElement;
    const current = input.valueAsNumber;
    const step = this.#stepSize;
    const rtl = this.#locale.isRtl;
    let next: number;
    switch (event.key) {
      case 'ArrowUp':
        next = current + step;
        break;
      case 'ArrowDown':
        next = current - step;
        break;
      case 'ArrowRight':
        next = current + (rtl ? -step : step);
        break;
      case 'ArrowLeft':
        next = current + (rtl ? step : -step);
        break;
      case 'PageUp':
        next = current + this.#largeStepSize;
        break;
      case 'PageDown':
        next = current - this.#largeStepSize;
        break;
      case 'Home':
        next = this.#min;
        break;
      case 'End':
        next = this.#max;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.#commit(input, next);
  };

  /** Range mode: a click on the track moves the nearest thumb there. */
  #onTrackPointerDown = (event: PointerEvent): void => {
    const track = this.#track;
    const start = this.input;
    const end = this.#end;
    if (!this.range || event.target !== track || !track || !start || !end) return;
    if (start.disabled || event.button !== 0) return;
    const rect = track.getBoundingClientRect();
    const usable = Math.max(1, rect.width - 2 * THUMB_INSET);
    const offset = this.#locale.isRtl ? rect.right - event.clientX : event.clientX - rect.left;
    const ratio = Math.min(1, Math.max(0, (offset - THUMB_INSET) / usable));
    const value = this.#min + ratio * (this.#max - this.#min);
    const endValue = this.valueEnd ?? this.#max;
    const target = Math.abs(value - this.value) <= Math.abs(value - endValue) ? start : end;
    // Equal distance and the click is past the end thumb: move the end thumb.
    const input = target === start && value > endValue ? end : target;
    event.preventDefault();
    input.focus();
    this.#commit(input, value);
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-slider': UndSlider;
  }
}
