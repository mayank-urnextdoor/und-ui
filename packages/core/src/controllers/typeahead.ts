/**
 * Typeahead for listbox, menu and tree: printable characters typed in quick
 * succession build a search string; focus moves to the next item whose label
 * starts with it. Repeating one character cycles through matches. Ignored
 * during IME composition and with modifier keys (WCAG 2.1.4).
 */
import type { ReactiveController, ReactiveControllerHost } from 'lit';

export interface TypeaheadOptions {
  getItems: () => HTMLElement[];
  /** Index of the currently active item (search starts after it). */
  getActiveIndex: () => number;
  /** Called with the matching index. */
  onMatch: (index: number, item: HTMLElement) => void;
  /** Text used for matching (default: trimmed `textContent`). */
  getLabel?: (item: HTMLElement) => string;
  /** Locale for case folding. */
  getLocale?: () => string | undefined;
  /** Buffer reset delay in ms (default 500). */
  timeout?: number;
  /** Attach a keydown listener to the host (default `true`). */
  listen?: boolean;
}

type Host = ReactiveControllerHost & HTMLElement;

export class TypeaheadController implements ReactiveController {
  readonly #host: Host;
  readonly #options: TypeaheadOptions;
  #buffer = '';
  #timer: ReturnType<typeof setTimeout> | undefined;

  constructor(host: Host, options: TypeaheadOptions) {
    this.#host = host;
    this.#options = options;
    host.addController(this);
  }

  /** The current search string (exposed for tests and debugging). */
  get buffer(): string {
    return this.#buffer;
  }

  hostConnected(): void {
    if (this.#options.listen !== false) this.#host.addEventListener('keydown', this.handleKeydown);
  }

  hostDisconnected(): void {
    this.#host.removeEventListener('keydown', this.handleKeydown);
    this.reset();
  }

  reset(): void {
    this.#buffer = '';
    if (this.#timer !== undefined) clearTimeout(this.#timer);
    this.#timer = undefined;
  }

  /** Processes a keydown. Returns `true` when it was consumed as typeahead. */
  handleKeydown = (event: KeyboardEvent): boolean => {
    if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return false;
    if (event.key.length !== 1 || (event.key === ' ' && this.#buffer === '')) return false;

    const locale = this.#options.getLocale?.();
    const char = event.key.toLocaleLowerCase(locale);
    if (this.#timer !== undefined) clearTimeout(this.#timer);
    this.#timer = setTimeout(() => this.reset(), this.#options.timeout ?? 500);

    const repeating = this.#buffer.length > 0 && [...this.#buffer].every((c) => c === char);
    this.#buffer = repeating ? char : this.#buffer + char;

    const index = this.#search(this.#buffer, locale);
    if (index === -1) return false;
    const item = this.#options.getItems()[index];
    if (!item) return false;
    event.preventDefault();
    this.#options.onMatch(index, item);
    return true;
  };

  #search(query: string, locale: string | undefined): number {
    const items = this.#options.getItems();
    const count = items.length;
    if (count === 0) return -1;
    const getLabel = this.#options.getLabel ?? ((item: HTMLElement) => item.textContent ?? '');
    const start = this.#options.getActiveIndex();
    // A single character starts after the active item so repeats cycle;
    // a longer query re-checks the active item first.
    const offset = query.length === 1 ? 1 : 0;
    for (let i = 0; i < count; i += 1) {
      const index = (start + offset + i + count) % count;
      const item = items[index];
      if (!item || item.hasAttribute('disabled')) continue;
      const label = getLabel(item).trim().toLocaleLowerCase(locale);
      if (label.startsWith(query)) return index;
    }
    return -1;
  }
}
