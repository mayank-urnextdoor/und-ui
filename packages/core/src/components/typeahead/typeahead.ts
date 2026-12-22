import { css, type PropertyValues } from 'lit';
import { announce } from '../../controllers/live-announcer.js';
import { UndCombobox, type ComboboxSearchDetail } from '../combobox/combobox.js';
import { comboboxStyles } from '../combobox/combobox.styles.js';

export interface TypeaheadSearchDetail extends ComboboxSearchDetail {
  /**
   * Aborted when a newer search starts or the element is removed. Pass it to
   * `fetch` so a slow, stale response cannot replace newer results.
   */
  signal: AbortSignal;
}

/**
 * Search-as-you-type suggestions loaded from a server: a thin layer over
 * `und-combobox` with its listbox, keyboard model and form behaviour, tuned
 * for asynchronous results.
 *
 * Typing fires a debounced `und-search` event (default 250 ms, only once the
 * text has `min-length` characters). The listener fetches results, sets
 * `loading` while it waits and then assigns `options`. While `loading` the
 * listbox carries `aria-busy` and the popup shows the loading text (also
 * announced); when results arrive their count is announced, and "No results"
 * shows when the list is empty. The options are never filtered on the client
 * (`filter="none"`).
 *
 * @summary A search input with asynchronously loaded suggestions.
 * @tag und-typeahead
 *
 * @fires {CustomEvent<TypeaheadSearchDetail>} und-search - The user typed; load options for `detail.query`. `detail.signal` aborts when the search is superseded.
 */
export class UndTypeahead extends UndCombobox {
  static override tagName = 'und-typeahead';

  // A search field, not a picker: no chevron, 8px inline padding (Astryx Typeahead).
  static override styles = [
    ...comboboxStyles,
    css`
      @layer und.components {
        .field {
          padding-inline: var(--und-space-2, 0.5rem);
        }

        .toggle {
          display: none;
        }

        .spinner {
          inset-inline-end: var(--und-space-2, 0.5rem);
        }
      }
    `,
  ];

  static override properties = {
    ...UndCombobox.properties,
    minLength: { type: Number, attribute: 'min-length' },
  };

  /**
   * Fewest characters that start a search and open the popup.
   * @attr min-length
   */
  declare minLength: number;

  #controller: AbortController | undefined;

  constructor() {
    super();
    this.filter = 'none';
    this.debounce = 250;
    this.minLength = 1;
    // Registered first, so it runs before the application's listeners.
    this.addEventListener('und-search', this.#onSearch);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#controller?.abort();
  }

  #onSearch = (event: Event): void => {
    const detail = (event as CustomEvent<TypeaheadSearchDetail>).detail;
    this.#controller?.abort();
    if (detail.query.trim().length < this.minLength) {
      this.#controller = undefined;
      event.stopImmediatePropagation();
      return;
    }
    this.#controller = new AbortController();
    detail.signal = this.#controller.signal;
  };

  protected override willUpdate(changed: PropertyValues<this>): void {
    super.willUpdate(changed);
    const typed = this.inputValue.trim().length;
    const browsing = this.openOnFocus && typed === 0;
    if (this.open && typed < this.minLength && !browsing) this.open = false;
  }

  protected override updated(changed: PropertyValues): void {
    super.updated(changed);
    if (changed.has('loading') && this.open) {
      if (this.loading) {
        void announce(this.loadingText);
      } else if (changed.get('loading') === true) {
        const count = this.options?.length ?? 0;
        void announce(count === 0 ? this.noResultsText : this.resultsMessage(count));
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-typeahead': UndTypeahead;
  }
}
