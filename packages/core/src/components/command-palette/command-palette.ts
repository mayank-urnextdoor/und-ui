import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isModalOpen } from '../../internal/overlay.js';
import { isServer } from '../../utils/ssr-safe.js';
import { UndDialog } from '../dialog/dialog.js';
import { dialogStyles } from '../dialog/dialog.styles.js';
import {
  edgeEnabled,
  indexFromEvent,
  jumpEnabled,
  nextEnabled,
  optionId,
} from '../listbox/listbox.js';
import { commandPaletteStyles } from './command-palette.styles.js';

/** One command in the palette. */
export interface PaletteCommand {
  /** Reported by `und-select`. */
  value: string;
  /** The visible name; also searched. */
  label: string;
  /** Heading the command is listed under (consecutive commands share one group). */
  group?: string;
  /** Extra words that find the command ("create" for "New file"). */
  keywords?: string;
  /** Shortcut text shown at the end of the row ("Ctrl+N"). Display only. */
  shortcut?: string;
  disabled?: boolean;
}

/**
 * Decides whether a command matches the typed text. `collator` compares text
 * for the palette's locale, ignoring case and accents.
 */
export type PaletteFilter = (
  command: PaletteCommand,
  query: string,
  collator: Intl.Collator,
) => boolean;

/** Strings the palette shows besides your commands. Replace any of them to translate. */
export interface PaletteHints {
  navigate: string;
  run: string;
  close: string;
}

const PAGE_JUMP = 6;
/** Extra code units a search window may span to absorb ignorable combining marks. */
const MARK_SLACK = 3;

/** True when `text` contains `part`, compared with `collator` (case, accents and punctuation per locale). */
function containsLoose(text: string, part: string, collator: Intl.Collator): boolean {
  const needle = part.normalize('NFC');
  const haystack = text.normalize('NFC');
  if (!needle) return true;
  // A window may be a little longer than the query: the collator ignores
  // marks such as a nukta or an accent, which add code units.
  for (let start = 0; start < haystack.length; start += 1) {
    for (let extra = 0; extra <= MARK_SLACK; extra += 1) {
      const end = start + needle.length + extra;
      if (end > haystack.length) break;
      if (collator.compare(haystack.slice(start, end), needle) === 0) return true;
    }
  }
  return false;
}

/**
 * The default filter: every whitespace-separated word of the query must occur
 * in the label or keywords, compared with an `Intl.Collator` (case and accent
 * insensitive, locale aware, so Devanagari and other scripts work).
 */
export const defaultPaletteFilter: PaletteFilter = (command, query, collator) => {
  const text = `${command.label} ${command.keywords ?? ''}`;
  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => containsLoose(text, word, collator));
};

/** True when the key event is the combination `combo` ("mod+k", "ctrl+shift+p", "alt+/"). */
export function matchesCombo(event: KeyboardEvent, combo: string): boolean {
  const parts = combo.toLowerCase().split('+');
  const key = parts.pop();
  if (!key) return false;
  const has = (...names: string[]): boolean => names.some((name) => parts.includes(name));
  const modifier = has('mod')
    ? event.ctrlKey || event.metaKey
    : event.ctrlKey === has('ctrl', 'control') && event.metaKey === has('meta', 'cmd');
  return (
    modifier &&
    event.altKey === has('alt', 'option') &&
    event.shiftKey === has('shift') &&
    event.key.toLowerCase() === key
  );
}

/**
 * A command palette: a modal dialog with a search field and a filtered list of
 * commands, built on `und-dialog` (so it traps focus, locks scrolling and
 * returns focus to what opened it). It follows the WAI-ARIA combobox with a
 * listbox popup: focus stays in the search field, the Up and Down Arrow keys
 * move the active command, Enter runs it and Escape closes the palette.
 *
 * Declare commands as native `<option>` (and `<optgroup>`) children, or set
 * the `commands` property. `<option data-shortcut="Ctrl+N" data-keywords="create">`
 * carries a shortcut hint and search words. Choosing a command fires
 * `und-select` and closes the palette; the app does the work.
 *
 * Opening it from the keyboard is opt-in: add `hotkey` to open it with
 * Ctrl+K or Cmd+K (change the combination with `hotkey-combo`). Typing is
 * filtered by `filter`, which defaults to a locale-aware collator comparison.
 *
 * @summary A searchable list of commands in a modal dialog.
 * @tag und-command-palette
 *
 * @slot - `<option>` and `<optgroup>` elements that declare the commands.
 * @slot footer - Replaces the keyboard hints at the bottom.
 *
 * @csspart dialog - The native `<dialog>` element.
 * @csspart search - The search row.
 * @csspart input - The search field.
 * @csspart list - The scrolling list of commands.
 * @csspart option - A command.
 * @csspart group-label - A group heading.
 * @csspart shortcut - A command's shortcut hint.
 * @csspart empty - The "no results" message.
 * @csspart hints - The default footer hints.
 *
 * @cssprop [--und-command-palette-width] - Preferred inline size.
 * @cssprop [--und-command-palette-search-padding-block] - Block padding of the search row.
 * @cssprop [--und-command-palette-search-padding-inline] - Inline padding of the search row.
 * @cssprop [--und-command-palette-item-radius] - Corner radius of an option.
 *
 * @cssstate open - The palette is open.
 *
 * @fires {CustomEvent<{ value: string; label: string }>} und-select - A command was chosen. Cancelable: `preventDefault()` keeps the palette open.
 * @fires {CustomEvent<{ query: string }>} und-query-change - The search text changed.
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The user asked to open or close the palette. Cancelable.
 */
export class UndCommandPalette extends UndDialog {
  static override tagName = 'und-command-palette';
  static override styles = [dialogStyles, commandPaletteStyles];

  static override properties = {
    ...UndDialog.properties,
    commands: { attribute: false },
    filter: { attribute: false },
    hints: { attribute: false },
    resultCountLabel: { attribute: false },
    placeholder: {},
    searchLabel: { attribute: 'search-label' },
    emptyLabel: { attribute: 'empty-label' },
    hotkey: { type: Boolean },
    hotkeyCombo: { attribute: 'hotkey-combo' },
  };

  /**
   * The commands, instead of `<option>` children.
   */
  declare commands: PaletteCommand[] | undefined;

  /**
   * Decides which commands match the typed text. Defaults to
   * {@link defaultPaletteFilter}.
   */
  declare filter: PaletteFilter;

  /** Texts of the footer hints. */
  declare hints: PaletteHints;

  /**
   * Builds the spoken result count ("3 results"), announced as the search
   * text changes.
   */
  declare resultCountLabel: (count: number) => string;

  /**
   * Placeholder of the search field.
   * @attr placeholder
   */
  declare placeholder: string;

  /**
   * Accessible name of the search field.
   * @attr search-label
   */
  declare searchLabel: string;

  /**
   * Text shown (and announced) when nothing matches.
   * @attr empty-label
   */
  declare emptyLabel: string;

  /**
   * Opens and closes the palette with a keyboard shortcut anywhere on the page.
   * Off unless set.
   * @attr hotkey
   */
  declare hotkey: boolean;

  /**
   * The shortcut used when `hotkey` is set. `mod` is Ctrl or Cmd.
   * @attr hotkey-combo
   */
  declare hotkeyCombo: string;

  #locale = new LocaleDirController(this);
  #declared: PaletteCommand[] = [];
  #shown: PaletteCommand[] = [];
  #observer: MutationObserver | undefined;
  #scrolledTo = -1;
  #query = '';
  #active = -1;

  constructor() {
    super();
    this.label = 'Command palette';
    this.commands = undefined;
    this.filter = defaultPaletteFilter;
    this.hints = { navigate: 'to navigate', run: 'to run', close: 'to close' };
    this.resultCountLabel = (count) => (count === 1 ? '1 result' : `${count} results`);
    this.placeholder = 'Type a command or search…';
    this.searchLabel = 'Search commands';
    this.emptyLabel = 'No results found';
    this.hotkey = false;
    this.hotkeyCombo = 'mod+k';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.#readDeclared();
    this.#observer = new MutationObserver(() => {
      this.#readDeclared();
      this.requestUpdate();
    });
    this.#observer.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['value', 'label', 'disabled', 'data-keywords', 'data-shortcut'],
    });
    document.addEventListener('keydown', this.#onHotkey);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    document.removeEventListener('keydown', this.#onHotkey);
  }

  #readDeclared(): void {
    this.#declared = [...this.querySelectorAll('option')].map((option) => {
      const group =
        option.parentElement instanceof HTMLOptGroupElement ? option.parentElement : null;
      return {
        value: option.value,
        label: option.label || option.value,
        disabled: option.disabled || (group?.disabled ?? false),
        ...(group ? { group: group.label } : {}),
        ...(option.dataset['keywords'] ? { keywords: option.dataset['keywords'] } : {}),
        ...(option.dataset['shortcut'] ? { shortcut: option.dataset['shortcut'] } : {}),
      };
    });
  }

  #onHotkey = (event: KeyboardEvent): void => {
    if (!this.hotkey || event.defaultPrevented || event.isComposing || event.repeat) return;
    if (!matchesCombo(event, this.hotkeyCombo)) return;
    // Another modal dialog owns the keyboard right now.
    if (!this.open && isModalOpen()) return;
    event.preventDefault();
    this.requestOpen(!this.open, 'command');
  };

  protected override willUpdate(changed: PropertyValues<this>): void {
    super.willUpdate(changed);
    if (changed.has('open') && this.open) {
      this.#query = '';
      this.#active = -1;
    }
    this.#compute();
    // Keep an active command, or start on the first one that can run.
    if (this.#shown[this.#active]?.disabled !== false) {
      this.#active = edgeEnabled(this.#shown, 1);
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (this.#active !== this.#scrolledTo && this.#active >= 0) {
      this.#scrolledTo = this.#active;
      this.renderRoot
        .querySelector<HTMLElement>(`#${optionId(this.#active)}`)
        ?.scrollIntoView({ block: 'nearest' });
    }
  }

  #compute(): void {
    const all = this.commands ?? this.#declared;
    const query = this.#query.trim();
    if (!query) {
      this.#shown = all;
      return;
    }
    const collator = new Intl.Collator(this.#locale.lang || undefined, {
      usage: 'search',
      sensitivity: 'base',
      ignorePunctuation: true,
    });
    this.#shown = all.filter((command) => this.filter(command, query, collator));
  }

  #move(step: 1 | -1): void {
    const next = nextEnabled(this.#shown, this.#active, step);
    this.#active = next === -1 ? edgeEnabled(this.#shown, step === 1 ? 1 : -1) : next;
    this.requestUpdate();
  }

  #choose(index: number): void {
    const command = this.#shown[index];
    if (!command || command.disabled) return;
    const proceed = this.emit(
      'und-select',
      { value: command.value, label: command.label },
      { cancelable: true },
    );
    if (proceed) this.requestOpen(false, 'select');
  }

  #onInput = (event: Event): void => {
    this.#query = (event.target as HTMLInputElement).value;
    this.requestUpdate();
    this.emit('und-query-change', { query: this.#query });
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.#move(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'PageDown' || event.key === 'PageUp') {
      event.preventDefault();
      this.#active = jumpEnabled(
        this.#shown,
        this.#active,
        event.key === 'PageDown' ? PAGE_JUMP : -PAGE_JUMP,
      );
      this.requestUpdate();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.#choose(this.#active);
    }
  };

  #onPointerMove = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;
    const index = indexFromEvent(event);
    if (index >= 0 && index !== this.#active && !this.#shown[index]?.disabled) {
      this.#active = index;
      this.requestUpdate();
    }
  };

  #onListClick = (event: MouseEvent): void => {
    const index = indexFromEvent(event);
    if (index >= 0) this.#choose(index);
  };

  /** Clicking a command must not take focus away from the search field. */
  #keepFocus = (event: Event): void => event.preventDefault();

  #renderOption(command: PaletteCommand, index: number): TemplateResult {
    return html`<div
      id=${optionId(index)}
      part="option"
      class="option"
      role="option"
      data-index=${index}
      aria-selected=${index === this.#active ? 'true' : 'false'}
      aria-disabled=${command.disabled ? 'true' : nothing}
      ?data-active=${index === this.#active}
    >
      <span class="label">${command.label}</span>
      ${
        command.shortcut
          ? html`<span part="shortcut" class="shortcut">${command.shortcut}</span>`
          : nothing
      }
    </div>`;
  }

  #renderList(): TemplateResult[] {
    const out: TemplateResult[] = [];
    let position = 0;
    while (position < this.#shown.length) {
      const group = this.#shown[position]?.group;
      const start = position;
      const items: TemplateResult[] = [];
      while (position < this.#shown.length && this.#shown[position]?.group === group) {
        items.push(this.#renderOption(this.#shown[position] as PaletteCommand, position));
        position += 1;
      }
      out.push(
        group === undefined
          ? html`${items}`
          : html`<div role="group" aria-labelledby="group-${start}">
              <div id="group-${start}" part="group-label" class="group-label">${group}</div>
              ${items}
            </div>`,
      );
    }
    return out;
  }

  protected override renderContent(): TemplateResult {
    const count = this.#shown.length;
    const empty = count === 0;
    const status = this.#query.trim()
      ? empty
        ? this.emptyLabel
        : this.resultCountLabel(count)
      : '';
    const active = this.#active >= 0 ? optionId(this.#active) : undefined;
    return html`<h2 id="title" class="visually-hidden" tabindex="-1">${this.label}</h2>
      <div part="search" class="search">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.75" />
          <path
            d="M13.5 13.5L17 17"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
          />
        </svg>
        <input
          part="input"
          class="input"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded=${empty ? 'false' : 'true'}
          aria-controls="list"
          aria-activedescendant=${active ?? nothing}
          aria-label=${this.searchLabel}
          placeholder=${this.placeholder}
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          enterkeyhint="go"
          .value=${this.#query}
          @input=${this.#onInput}
          @keydown=${this.#onKeydown}
        />
      </div>
      <div
        id="list"
        part="list"
        class="list"
        role="listbox"
        aria-label=${this.label ?? nothing}
        ?hidden=${empty}
        @pointermove=${this.#onPointerMove}
        @pointerdown=${this.#keepFocus}
        @click=${this.#onListClick}
      >
        ${this.#renderList()}
      </div>
      <p part="empty" class="empty" aria-hidden="true" ?hidden=${!empty}>${this.emptyLabel}</p>
      <div class="visually-hidden" role="status">${status}</div>
      <slot name="footer"
        ><div part="hints" class="hints" aria-hidden="true">
          <span><kbd>↑</kbd> <kbd>↓</kbd> ${this.hints.navigate}</span>
          <span><kbd>Enter</kbd> ${this.hints.run}</span>
          <span><kbd>Esc</kbd> ${this.hints.close}</span>
        </div></slot
      >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-command-palette': UndCommandPalette;
  }
}
