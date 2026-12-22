import type { PropertyValues } from 'lit';
import { announce } from '../../controllers/live-announcer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import { createPart, PART_ATTRIBUTE } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { createStrings, formatString } from '../shared/strings.js';
import { fileInputStyles } from './file-input.styles.js';

/** Why a file was left out. */
export type FileRejectReason = 'type' | 'size' | 'count';

export interface FileRejection {
  name: string;
  reason: FileRejectReason;
}

/** Detail of `und-reject`. */
export interface FileRejectDetail {
  rejections: FileRejection[];
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/** The Astryx upload mark: a tray with an arrow, drawn with DOM calls (no HTML strings). */
function createUploadIcon(): SVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'und-file-input__icon');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  for (const d of ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M17 8l-5-5-5 5', 'M12 3v12']) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  return svg;
}

const strings = createStrings({
  /** Text in the drop zone when several files are accepted. */
  promptMultiple: 'Drag files here or click to browse',
  /** Text in the drop zone when one file is accepted. */
  promptSingle: 'Drag a file here or click to browse',
  /** Accessible name of a remove button. Placeholder: {name}. */
  remove: 'Remove {name}',
  /** Visible text of a remove button. */
  removeText: 'Remove',
  /** Error for a file over `max-size`. Placeholders: {name}, {max}. */
  tooLarge: '{name} is larger than {max}.',
  /** Error for a file that `accept` does not allow. Placeholder: {name}. */
  wrongType: '{name} is not an accepted file type.',
  /** Error when more files than `max-files` are chosen. Placeholder: {count}. */
  tooMany: 'Choose at most {count} files.',
  /** Announced after files are added. Placeholder: {count}. */
  added: '{count} added',
  /** Announced after a file is removed. Placeholder: {name}. */
  removed: '{name} removed',
});

/** Replaces the built-in strings of `und-file-input` (for example with a Hindi bundle). */
export const setFileInputStrings = strings.set;

const UNITS = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const;

/** Formats a size in bytes with the locale's own unit names (`1.5 MB`). */
export function formatFileSize(bytes: number, locale?: string): string {
  let size = bytes;
  let unit = 0;
  while (size >= 1000 && unit < UNITS.length - 1) {
    size /= 1000;
    unit += 1;
  }
  try {
    return new Intl.NumberFormat(locale || undefined, {
      style: 'unit',
      unit: UNITS[unit],
      unitDisplay: 'short',
      maximumFractionDigits: unit === 0 ? 0 : 1,
    }).format(size);
  } catch {
    return `${Math.round(size * 10) / 10} ${['B', 'kB', 'MB', 'GB'][unit]}`;
  }
}

/** Whether `file` satisfies an `accept` list (`.pdf`, `image/*`, `image/png`). */
export function matchesAccept(file: { name: string; type: string }, accept: string): boolean {
  const tokens = accept
    .split(',')
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return tokens.some((token) => {
    if (token.startsWith('.')) return name.endsWith(token);
    if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
    return type === token;
  });
}

const sameFile = (a: File, b: File): boolean =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

function toFileList(files: File[]): FileList | undefined {
  try {
    const transfer = new DataTransfer();
    for (const file of files) transfer.items.add(file);
    return transfer.files;
  } catch {
    // No constructable DataTransfer: the browser's own selection stays.
    return undefined;
  }
}

/**
 * A file picker with a drop zone and a list of the chosen files. The native
 * `<input type="file">` stays visible in the light DOM (ADR 0002): it is the
 * keyboard, screen reader and form control, and submits its files natively.
 * Dropping files on the zone sets the same input; the list shows each
 * file's name and size with a Remove button. `accept`, `max-size` and
 * `max-files` are checked on pick and drop: files that do not pass are left
 * out and a message names each one (also announced politely).
 *
 * @summary A labelled file input with drop zone, file list and validation messages.
 * @tag und-file-input
 *
 * @fires {Event} change - The selection changed (pick, drop or remove). Read `files` for the accepted files.
 * @fires {CustomEvent<FileRejectDetail>} und-reject - Some files were left out; the detail names them and why.
 *
 * @csspart zone - The drop zone.
 *
 * @cssprop [--und-file-input-padding] - Padding of the drop zone.
 * @cssprop [--und-field-gap] - Gap between label, description, zone, list and error.
 */
export class UndFileInput extends UndFieldElement {
  static override tagName = 'und-file-input';
  static override lightStyles = [fieldStyles, errorSummaryStyles, fileInputStyles];

  static override properties = {
    accept: {},
    multiple: { type: Boolean, reflect: true },
    maxSize: { type: Number, attribute: 'max-size' },
    maxFiles: { type: Number, attribute: 'max-files' },
    placeholder: {},
  };

  /**
   * Accepted file types, as on a native file input: extensions (`.pdf`),
   * MIME types (`image/png`) or wildcards (`image/*`), comma-separated.
   * @attr accept
   */
  declare accept: string | undefined;

  /**
   * Allows choosing and dropping several files.
   * @attr multiple
   */
  declare multiple: boolean;

  /**
   * Largest accepted size of one file, in bytes.
   * @attr max-size
   */
  declare maxSize: number | undefined;

  /**
   * Largest number of files (with `multiple`).
   * @attr max-files
   */
  declare maxFiles: number | undefined;

  /**
   * Prompt text in the drop zone, replacing the built-in "Drag a file here or click to browse".
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  readonly #locale = new LocaleDirController(this);
  #zone: HTMLElement | undefined;
  #prompt: HTMLElement | undefined;
  #list: HTMLUListElement | undefined;
  #fileError = '';
  /** Set while this element dispatches its own `change`. */
  #dispatching = false;
  #dragDepth = 0;

  constructor() {
    super();
    this.multiple = false;
  }

  /** The native file input. */
  get input(): HTMLInputElement | undefined {
    return this.control as HTMLInputElement | undefined;
  }

  /** The accepted files. */
  get files(): File[] {
    return [...(this.input?.files ?? [])];
  }

  /** Opens the file picker. */
  openPicker(): void {
    this.input?.click();
  }

  /** Empties the selection. */
  clear(): void {
    this.#setFiles([], true);
  }

  protected override get shownError(): string {
    return this.error || this.#fileError || super.shownError;
  }

  protected override findProvidedControl(): NativeControl | null {
    return this.querySelector<HTMLInputElement>(
      `:scope > input[type="file"]:not([${PART_ATTRIBUTE}])`,
    );
  }

  protected override createControl(): NativeControl {
    const input = createPart('input', 'und-file-input__input', 'control');
    input.type = 'file';
    return input;
  }

  protected override assemble(parts: FieldParts): void {
    const input = parts.control as HTMLInputElement;
    input.classList.add('und-file-input__input');
    if (!input.hasAttribute(PART_ATTRIBUTE)) {
      this.multiple ||= input.multiple;
      this.accept ??= input.accept || undefined;
    }
    const field = createPart('div', 'und-field', 'field');
    const zone = createPart('div', 'und-file-input', 'zone');
    this.#zone = zone;
    this.#prompt = createPart('p', 'und-file-input__prompt', 'prompt');
    this.#prompt.setAttribute('aria-hidden', 'true');
    zone.append(input, createUploadIcon(), this.#prompt);
    this.#list = createPart('ul', 'und-file-input__list', 'list');
    field.append(parts.label, parts.description, zone, this.#list, parts.error);
    this.prepend(field);
    input.addEventListener('change', this.#onChange);
    zone.addEventListener('dragenter', this.#onDragEnter);
    zone.addEventListener('dragover', this.#onDragOver);
    zone.addEventListener('dragleave', this.#onDragLeave);
    zone.addEventListener('drop', this.#onDrop);
  }

  protected override resetControl(): void {
    const input = this.input;
    if (!input) return;
    input.value = '';
    this.#fileError = '';
    this.#renderList();
  }

  protected override updated(changed: PropertyValues<this>): void {
    const input = this.input;
    if (input) {
      input.multiple = this.multiple;
      if (this.accept) input.accept = this.accept;
      else input.removeAttribute('accept');
    }
    super.updated(changed);
    if (this.#prompt) {
      const text = strings.get();
      const prompt =
        this.placeholder || (this.multiple ? text.promptMultiple : text.promptSingle);
      if (this.#prompt.textContent !== prompt) this.#prompt.textContent = prompt;
    }
    if (changed.has('disabled') || changed.has('multiple')) this.#renderList();
  }

  /** Splits `candidates` into accepted files and rejections. */
  #screen(candidates: File[]): { accepted: File[]; rejections: FileRejection[] } {
    const accepted: File[] = [];
    const rejections: FileRejection[] = [];
    const limit = this.multiple ? (this.maxFiles ?? Number.POSITIVE_INFINITY) : 1;
    for (const file of candidates) {
      if (this.accept && !matchesAccept(file, this.accept)) {
        rejections.push({ name: file.name, reason: 'type' });
      } else if (this.maxSize !== undefined && file.size > this.maxSize) {
        rejections.push({ name: file.name, reason: 'size' });
      } else if (accepted.length >= limit) {
        rejections.push({ name: file.name, reason: 'count' });
      } else accepted.push(file);
    }
    return { accepted, rejections };
  }

  #messageFor(rejections: FileRejection[]): string {
    const text = strings.get();
    const locale = this.#locale.lang;
    const messages: string[] = [];
    let counted = false;
    for (const { name, reason } of rejections) {
      if (reason === 'type') messages.push(formatString(text.wrongType, { name }));
      else if (reason === 'size') {
        const max = formatFileSize(this.maxSize ?? 0, locale);
        messages.push(formatString(text.tooLarge, { name, max }));
      } else if (!counted) {
        counted = true;
        messages.push(
          formatString(text.tooMany, { count: this.multiple ? (this.maxFiles ?? 1) : 1 }),
        );
      }
    }
    return messages.join(' ');
  }

  /** Applies a candidate selection: screens it, sets the input, reports. */
  #apply(candidates: File[], fireChange: boolean): void {
    const { accepted, rejections } = this.#screen(candidates);
    this.#fileError = this.#messageFor(rejections);
    this.#setFiles(accepted, fireChange);
    if (rejections.length > 0) {
      this.emit<FileRejectDetail>('und-reject', { rejections });
      void announce(this.#fileError, { politeness: 'assertive' });
    }
  }

  #setFiles(files: File[], fireChange: boolean): void {
    const input = this.input;
    if (!input) return;
    const list = toFileList(files);
    if (list) input.files = list;
    else if (files.length === 0) input.value = '';
    this.#renderList();
    this.requestUpdate();
    if (!fireChange) return;
    this.#dispatching = true;
    try {
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    } finally {
      this.#dispatching = false;
    }
  }

  #onChange = (): void => {
    if (this.#dispatching) return;
    const picked = this.files;
    const { rejections } = this.#screen(picked);
    if (rejections.length > 0) {
      this.#apply(picked, false);
      return;
    }
    this.#fileError = '';
    this.#renderList();
    this.requestUpdate();
    if (picked.length > 0) {
      void announce(formatString(strings.get().added, { count: picked.length }));
    }
  };

  #hasFiles(event: DragEvent): boolean {
    return event.dataTransfer?.types.includes('Files') ?? false;
  }

  #onDragEnter = (event: DragEvent): void => {
    if (this.disabled || !this.#hasFiles(event)) return;
    event.preventDefault();
    this.#dragDepth += 1;
    this.#zone?.classList.add('und-file-input--dragging');
  };

  #onDragOver = (event: DragEvent): void => {
    if (this.disabled || !this.#hasFiles(event)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
  };

  #onDragLeave = (): void => {
    this.#dragDepth = Math.max(0, this.#dragDepth - 1);
    if (this.#dragDepth === 0) this.#zone?.classList.remove('und-file-input--dragging');
  };

  #onDrop = (event: DragEvent): void => {
    if (!this.#hasFiles(event)) return;
    event.preventDefault();
    this.#dragDepth = 0;
    this.#zone?.classList.remove('und-file-input--dragging');
    if (this.disabled) return;
    const dropped = [...(event.dataTransfer?.files ?? [])];
    if (dropped.length === 0) return;
    const current = this.multiple ? this.files : [];
    const merged = [...current];
    for (const file of dropped)
      if (!merged.some((entry) => sameFile(entry, file))) merged.push(file);
    this.#apply(merged, true);
    if (this.files.length > 0) {
      void announce(
        formatString(strings.get().added, { count: this.files.length - current.length }),
      );
    }
  };

  #renderList(): void {
    const list = this.#list;
    if (!list) return;
    const files = this.files;
    const text = strings.get();
    const locale = this.#locale.lang;
    list.replaceChildren(
      ...files.map((file, index) => {
        const item = createPart('li', 'und-file-input__item', 'item');
        const name = createPart('span', 'und-file-input__name', 'name');
        name.textContent = file.name;
        name.setAttribute('dir', 'auto');
        const size = createPart('span', 'und-file-input__size', 'size');
        size.textContent = formatFileSize(file.size, locale);
        const remove = createPart('button', 'und-file-input__remove', 'remove');
        remove.type = 'button';
        remove.textContent = text.removeText;
        remove.setAttribute('aria-label', formatString(text.remove, { name: file.name }));
        remove.disabled = this.disabled;
        remove.addEventListener('click', () => this.#remove(index));
        item.append(name, size, remove);
        return item;
      }),
    );
  }

  #remove(index: number): void {
    const files = this.files;
    const [gone] = files.splice(index, 1);
    this.#fileError = '';
    this.#setFiles(files, true);
    if (gone) void announce(formatString(strings.get().removed, { name: gone.name }));
    // Keep focus inside the component: the next Remove button, else the input.
    const buttons = this.#list?.querySelectorAll<HTMLButtonElement>('button') ?? [];
    (buttons[Math.min(index, buttons.length - 1)] ?? this.input)?.focus();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-file-input': UndFileInput;
  }
}
