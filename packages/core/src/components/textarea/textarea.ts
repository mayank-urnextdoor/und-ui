import type { PropertyValues } from 'lit';
import { supportsCss } from '../../utils/ssr-safe.js';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import { createPart, PART_ATTRIBUTE, syncStatusGlyph } from '../form-field/field-helpers.js';

/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { textareaStyles } from './textarea.styles.js';

export type TextareaResize = 'none' | 'vertical' | 'both';

const PASS_THROUGH = [
  ['placeholder', 'placeholder'],
  ['autocomplete', 'autocomplete'],
  ['minLength', 'minlength'],
  ['maxLength', 'maxlength'],
] as const;

/**
 * A multi-line text input. The native `<textarea>`, label, description and
 * error live in the light DOM (ADR 0002). `auto-resize` grows the field with
 * its content: CSS `field-sizing: content` where supported, a small script
 * fallback elsewhere.
 *
 * @summary A labelled multi-line text input that can grow with its content.
 * @tag und-textarea
 *
 * @slot start - Elements with `slot="start"` (an icon) drawn inside the box, before the first line.
 *
 * @fires {InputEvent} input - Native `input` from the inner `<textarea>`. `event.isComposing` is true during IME composition.
 * @fires {Event} change - Native `change`: fires when the value is committed, never in the middle of IME composition.
 *
 * @cssprop [--und-textarea-max-height] - Maximum block size before the field scrolls.
 * @cssprop [--und-textarea-rows] - Minimum rows while auto-resizing (set from `rows`).
 * @cssprop [--und-field-gap] - Gap between label, description, textarea and error.
 */
export class UndTextarea extends UndFieldElement {
  static override tagName = 'und-textarea';
  static override defaultStatusVariant = 'attached' as const;
  static override lightStyles = [fieldStyles, errorSummaryStyles, textareaStyles];

  static override properties = {
    value: {},
    defaultValue: { attribute: 'default-value' },
    rows: { type: Number },
    autoResize: { type: Boolean, attribute: 'auto-resize', reflect: true },
    resize: { reflect: true },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
    placeholder: {},
    autocomplete: {},
    minLength: { type: Number, attribute: 'minlength' },
    maxLength: { type: Number, attribute: 'maxlength' },
    size: { reflect: true },
    showCount: { type: Boolean, attribute: 'show-count', reflect: true },
    loading: { type: Boolean, reflect: true },
  };

  /**
   * Size: `lg` adds block padding (`sm` and `md` match Astryx and look alike).
   * @attr size
   */
  declare size: 'sm' | 'md' | 'lg';

  /**
   * Shows a character counter in the bottom corner. With `maxlength` it reads
   * "12/200" and turns red at the limit.
   * @attr show-count
   */
  declare showCount: boolean;

  #counter: HTMLElement | undefined;

  /**
   * Current value. The initial value is also the default restored by a form
   * reset, as on a native textarea.
   * @attr value
   */
  declare value: string;

  /**
   * Value restored on form reset (defaults to the initial `value`).
   * @attr default-value
   */
  declare defaultValue: string | undefined;

  /**
   * Visible rows (the minimum while auto-resizing).
   * @attr rows
   */
  declare rows: number;

  /**
   * Grows the field with its content (up to `--und-textarea-max-height`).
   * @attr auto-resize
   */
  declare autoResize: boolean;

  /**
   * Which directions the user can resize the field in.
   * @attr resize
   */
  declare resize: TextareaResize;

  /**
   * Makes the value read-only (still focusable and submitted).
   * @attr readonly
   */
  declare readOnly: boolean;

  /**
   * Placeholder hint. Never a substitute for a label.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Autofill hint, passed through (WCAG 1.3.5).
   * @attr autocomplete
   */
  declare autocomplete: string | undefined;

  /**
   * Minimum length (native validation).
   * @attr minlength
   */
  declare minLength: number | undefined;

  /**
   * Maximum length (native, counted in UTF-16 code units).
   * @attr maxlength
   */
  declare maxLength: number | undefined;

  /**
   * Shows a spinner inside the box and marks the textarea `aria-busy`.
   * @attr loading
   */
  declare loading: boolean;

  #adornments: HTMLElement | undefined;
  #statusIcon: HTMLElement | undefined;
  #spinner: HTMLElement | undefined;
  #hasStart = false;

  constructor() {
    super();
    this.value = '';
    this.loading = false;
    this.rows = 3;
    this.autoResize = false;
    this.resize = 'vertical';
    this.readOnly = false;
    this.size = 'md';
    this.showCount = false;
  }

  /** The native `<textarea>`. */
  get textarea(): HTMLTextAreaElement | undefined {
    return this.control as HTMLTextAreaElement | undefined;
  }

  /** Selects the text in the textarea. */
  select(): void {
    this.textarea?.select();
  }

  protected override findProvidedControl(): NativeControl | null {
    return this.querySelector<HTMLTextAreaElement>(`:scope > textarea:not([${PART_ATTRIBUTE}])`);
  }

  protected override createControl(): NativeControl {
    const textarea = createPart('textarea', 'und-textarea', 'control');
    textarea.setAttribute('dir', 'auto');
    return textarea;
  }

  protected override assemble(parts: FieldParts): void {
    const textarea = parts.control as HTMLTextAreaElement;
    textarea.classList.add('und-textarea');
    if (textarea.hasAttribute(PART_ATTRIBUTE)) {
      textarea.defaultValue = this.defaultValue ?? this.value;
    } else {
      this.value ||= textarea.value;
      this.defaultValue ??= textarea.defaultValue;
    }
    const field = createPart('div', 'und-field', 'field');
    const counter = createPart('span', 'und-textarea__counter', 'counter');
    counter.hidden = true;
    counter.setAttribute('aria-hidden', 'true');
    this.#counter = counter;
    const adornments = createPart('span', 'und-textarea__adornments', 'adornments');
    const starts = [...this.querySelectorAll(':scope > [slot="start"]')];
    if (starts.length > 0) {
      const start = createPart('span', 'und-textarea__start', 'start');
      start.append(...starts);
      adornments.append(start);
      this.#hasStart = true;
    }
    const end = createPart('span', 'und-textarea__end', 'end');
    end.setAttribute('aria-hidden', 'true');
    const statusIcon = createPart('span', 'und-textarea__status-icon', 'status-icon');
    statusIcon.hidden = true;
    const spinner = createPart('span', 'und-textarea__spinner', 'spinner');
    spinner.hidden = true;
    end.append(statusIcon, spinner);
    adornments.append(end);
    this.#adornments = adornments;
    this.#statusIcon = statusIcon;
    this.#spinner = spinner;
    field.append(parts.label, parts.description, adornments, textarea, counter, parts.error);
    this.prepend(field);
    textarea.addEventListener('input', () => {
      this.value = textarea.value;
      this.#fitContent();
    });
  }

  protected override resetControl(): void {
    const textarea = this.textarea;
    if (!textarea) return;
    textarea.value = textarea.defaultValue;
    this.value = textarea.value;
  }

  protected override updated(changed: PropertyValues<this>): void {
    const textarea = this.textarea;
    if (textarea) {
      textarea.rows = Math.max(1, this.rows || 1);
      textarea.readOnly = this.readOnly;
      for (const [property, attribute] of PASS_THROUGH) {
        const value = this[property];
        if (value === undefined || value === null || value === '' || Number.isNaN(value)) {
          textarea.removeAttribute(attribute);
        } else {
          textarea.setAttribute(attribute, String(value));
        }
      }
      if (changed.has('defaultValue') && this.defaultValue !== undefined) {
        textarea.defaultValue = this.defaultValue;
      }
      if (textarea.value !== this.value) textarea.value = this.value ?? '';
      textarea.classList.toggle('und-textarea--auto-resize', this.autoResize);
      textarea.classList.toggle('und-textarea--resize-none', this.resize === 'none');
      textarea.classList.toggle('und-textarea--resize-both', this.resize === 'both');
      if (this.autoResize) textarea.style.setProperty('--und-textarea-rows', String(textarea.rows));
      else textarea.style.removeProperty('--und-textarea-rows');
      this.#fitContent();
      this.#syncCounter(textarea);
      textarea.classList.toggle('und-textarea--lg', this.size === 'lg');
    }
    super.updated(changed);
    const status = this.shownStatus;
    for (const type of ['error', 'warning', 'success'] as const) {
      textarea?.classList.toggle(`und-textarea--${type}`, status === type);
    }
    const glyph = this.loading ? undefined : this.boxStatus;
    const statusIcon = this.#statusIcon;
    if (statusIcon) {
      syncStatusGlyph(statusIcon, glyph);
      if (glyph) statusIcon.dataset['status'] = glyph;
    }
    if (this.#spinner) this.#spinner.hidden = !this.loading;
    const hasEnd = this.loading || glyph !== undefined;
    if (this.#adornments) this.#adornments.hidden = !this.#hasStart && !hasEnd;
    if (textarea) {
      textarea.classList.toggle('und-textarea--start', this.#hasStart);
      textarea.classList.toggle('und-textarea--end', hasEnd);
      textarea.setAttribute('aria-busy', String(this.loading));
    }
  }

  #syncCounter(textarea: HTMLTextAreaElement): void {
    const counter = this.#counter;
    if (!counter) return;
    const max = this.maxLength;
    const show = this.showCount;
    counter.hidden = !show;
    textarea.classList.toggle('und-textarea--counter', show);
    if (!show) return;
    const length = [...(this.value ?? '')].length;
    const text = max ? `${length}/${max}` : String(length);
    if (counter.textContent !== text) counter.textContent = text;
    counter.classList.toggle(
      'und-textarea__counter--over',
      max !== undefined && max > 0 && length >= max,
    );
  }

  /** Script fallback for engines without `field-sizing: content`. */
  #fitContent(): void {
    const textarea = this.textarea;
    if (!textarea || supportsCss('field-sizing: content')) return;
    if (!this.autoResize) {
      textarea.style.removeProperty('block-size');
      return;
    }
    textarea.style.blockSize = 'auto';
    const style = getComputedStyle(textarea);
    const borders = parseFloat(style.borderBlockStartWidth) + parseFloat(style.borderBlockEndWidth);
    textarea.style.blockSize = `${textarea.scrollHeight + borders}px`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-textarea': UndTextarea;
  }
}
