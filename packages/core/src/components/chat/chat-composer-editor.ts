/* Behaviour and visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
/**
 * The token editor of `und-chat-composer`: a light-DOM contenteditable with
 * trigger menus (@ mentions, / commands) and atomic inline token chips.
 * Loaded on demand by the composer (only when an `und-chat-suggestions`
 * child or `paste-as-token` asks for it), so a plain composer stays a
 * textarea and never downloads this module.
 *
 * Safety: the DOM is built with nodes and `textContent` only, pasted and
 * dropped content is reduced to plain text, and formatting commands are
 * refused. The editable and the listbox share one tree, so `aria-controls`
 * and `aria-activedescendant` resolve.
 */
import { css } from 'lit';
import { announce } from '../../controllers/live-announcer.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import type {
  ChatComposerToken,
  ChatSuggestion,
  ChatSuggestionSource,
  UndChatSuggestions,
} from './chat-suggestions.js';

/** A token in the composer, with the id the composer gave it. */
export interface ChatComposerTokenInfo extends ChatComposerToken {
  id: string;
}

/** Texts of the token editor (`strings` on `und-chat-composer`). */
export interface ChatComposerStrings {
  /** Accessible name of the suggestions listbox. */
  suggestions: string;
  /** Shown when no suggestion matches. */
  noResults: string;
  /** Shown while an async search runs. */
  searching: string;
  /** Announced when a token is inserted; `{label}` is replaced. */
  tokenAdded: string;
  /** Announced when a token is removed; `{label}` is replaced. */
  tokenRemoved: string;
  /** Label of a pasted single-line text token; `{chars}` is replaced. */
  pastedChars: string;
  /** Label of a pasted multi-line text token; `{lines}` and `{chars}` are replaced. */
  pastedLines: string;
}

export const CHAT_COMPOSER_STRINGS: ChatComposerStrings = {
  suggestions: 'Suggestions',
  noResults: 'No results',
  searching: 'Searching…',
  tokenAdded: '{label} added',
  tokenRemoved: '{label} removed',
  pastedChars: '{chars} characters',
  pastedLines: '{lines} lines, {chars} characters',
};

/** What the editor needs from the composer. */
export interface ChatEditorBridge {
  readonly host: HTMLElement;
  isDisabled(): boolean;
  sendKey(): 'enter' | 'mod-enter' | 'none';
  pasteThreshold(): number | undefined;
  maxLength(): number | undefined;
  strings(): ChatComposerStrings;
  /** Sends the current value (returns false when nothing was sent). */
  submit(): boolean;
  /** The content changed (`user` for edits, not for `value` assignments). */
  changed(user: boolean): void;
  /** Dispatches an `und-` event on the composer; returns false when cancelled. */
  emit(name: string, detail: unknown, cancelable: boolean): boolean;
}

interface TriggerConfig {
  el: HTMLElement;
  char: string;
  multiWord: boolean;
  insert: 'token' | 'text';
  color: string | undefined;
  showTrigger: boolean;
  label: string | undefined;
  emptyText: string | undefined;
  loadingText: string | undefined;
  debounce: number;
}

interface ActiveTrigger {
  config: TriggerConfig;
  node: Text;
  start: number;
  query: string;
}

type SuggestionsElement = HTMLElement &
  Partial<Pick<UndChatSuggestions, 'items' | 'source' | 'deserialize'>>;

const TOKEN = 'data-und-token';
const TRAIL = 'data-und-trail';
const NBSP = ' ';
const MAX_MULTI_WORD = 64;
const GAP = 4;
const MARGIN = 8;

let uid = 0;

const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );

const isToken = (node: Node | null | undefined): node is HTMLElement =>
  node instanceof HTMLElement && node.hasAttribute(TOKEN);

const isTrail = (node: Node | null | undefined): boolean =>
  node instanceof HTMLElement && node.hasAttribute(TRAIL);

const isBoundary = (char: string | undefined): boolean => char === undefined || /\s/.test(char);

function readItems(el: SuggestionsElement): readonly ChatSuggestion[] {
  if (Array.isArray(el.items)) return el.items;
  try {
    const parsed: unknown = JSON.parse(el.getAttribute('items') ?? '[]');
    return Array.isArray(parsed) ? (parsed as ChatSuggestion[]) : [];
  } catch {
    return [];
  }
}

function readTrigger(el: HTMLElement): TriggerConfig {
  const debounce = Number(el.getAttribute('debounce') ?? 150);
  return {
    el,
    char: el.getAttribute('trigger') || '@',
    multiWord: el.hasAttribute('multi-word'),
    insert: el.getAttribute('insert') === 'text' ? 'text' : 'token',
    color: el.getAttribute('color') ?? undefined,
    showTrigger: el.hasAttribute('show-trigger'),
    label: el.getAttribute('label') ?? undefined,
    emptyText: el.getAttribute('empty-text') ?? undefined,
    loadingText: el.getAttribute('loading-text') ?? undefined,
    debounce: Number.isFinite(debounce) && debounce >= 0 ? debounce : 150,
  };
}

/** The trigger whose query the caret is in (port of Astryx `findActiveTrigger`). */
function findActive(
  before: string,
  triggers: readonly TriggerConfig[],
): { config: TriggerConfig; start: number; query: string } | null {
  let active: { config: TriggerConfig; start: number } | null = null;
  for (let i = 0; i < before.length; i++) {
    const char = before.charAt(i);
    if (char === '\n') {
      active = null;
      continue;
    }
    if (active && !active.config.multiWord) {
      if (/\s/.test(char)) active = null;
      continue;
    }
    if (active && i - active.start > MAX_MULTI_WORD) active = null;
    if (!isBoundary(i > 0 ? before[i - 1] : undefined)) continue;
    const config = triggers.find((trigger) => trigger.char === char);
    if (!config) continue;
    if (active && config.char !== active.config.char) continue;
    active = { config, start: i };
  }
  if (!active) return null;
  const query = before.slice(active.start + active.config.char.length);
  if (active.config.multiWord && query.length > MAX_MULTI_WORD) return null;
  return { ...active, query };
}

function staticSearch(items: readonly ChatSuggestion[], query: string): ChatSuggestion[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [...items];
  return items.filter((item) => (item.label ?? item.value).toLowerCase().includes(needle));
}

function setEditable(el: HTMLElement, on: boolean): void {
  if (!on) {
    el.contentEditable = 'false';
    return;
  }
  try {
    el.contentEditable = 'plaintext-only';
  } catch {
    // Engines without plaintext-only throw; rich editing is tamed below.
  }
  if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true';
}

const supportsPopover = (el: HTMLElement): boolean => 'showPopover' in el;

export class ChatComposerEditor {
  readonly editable: HTMLDivElement;
  readonly menu: HTMLDivElement;
  readonly #listbox: HTMLDivElement;
  readonly #message: HTMLDivElement;
  readonly #b: ChatEditorBridge;
  readonly #doc: Document;
  readonly #id = `und-chat-composer-menu-${String(++uid)}`;
  readonly #info = new WeakMap<Element, ChatComposerTokenInfo>();
  #composing = false;
  #active: ActiveTrigger | null = null;
  #items: ChatSuggestion[] = [];
  #highlight = -1;
  #loading = false;
  #hidden = false;
  #request = 0;
  #timer: ReturnType<typeof setTimeout> | undefined;
  #dismissed: { char: string; start: number; query: string; node: Text } | null = null;
  #anchor: Range | null = null;
  #shown = false;
  #disabled: boolean | undefined;
  #placeholder: string | undefined;

  constructor(bridge: ChatEditorBridge) {
    this.#b = bridge;
    const host = bridge.host;
    this.#doc = host.ownerDocument;
    adoptLightStyles(host, chatComposerEditorStyles);

    const editable = this.#doc.createElement('div');
    editable.className = 'und-chat-composer-editor';
    editable.slot = 'input';
    editable.tabIndex = 0;
    editable.spellcheck = true;
    // `dir` is set by the composer: `auto` once there is text, else inherited.
    editable.setAttribute('autocapitalize', 'sentences');
    editable.setAttribute('inputmode', 'text');
    this.editable = editable;

    const menu = this.#doc.createElement('div');
    menu.className = 'und-chat-composer-menu';
    menu.slot = 'suggestions-menu';
    if (supportsPopover(menu)) menu.popover = 'manual';
    else menu.hidden = true;
    const listbox = this.#doc.createElement('div');
    listbox.id = this.#id;
    listbox.setAttribute('role', 'listbox');
    listbox.className = 'und-chat-composer-listbox';
    const message = this.#doc.createElement('div');
    message.className = 'und-chat-composer-menu-message';
    message.setAttribute('role', 'status');
    menu.append(listbox, message);
    this.menu = menu;
    this.#listbox = listbox;
    this.#message = message;

    editable.addEventListener('keydown', this.#onKeydown);
    editable.addEventListener('keyup', this.#onKeyup);
    editable.addEventListener('beforeinput', this.#onBeforeInput);
    editable.addEventListener('input', this.#onInput);
    editable.addEventListener('paste', this.#onPaste);
    editable.addEventListener('dragover', this.#onDragOver);
    editable.addEventListener('drop', this.#onDrop);
    editable.addEventListener('click', this.#onClick);
    editable.addEventListener('blur', this.#onBlur);
    editable.addEventListener('compositionstart', () => {
      this.#composing = true;
    });
    editable.addEventListener('compositionend', () => {
      this.#composing = false;
      // The committed text arrives with the input event that follows.
      setTimeout(() => {
        this.#detect();
      });
    });
    menu.addEventListener('mousedown', (event) => {
      event.preventDefault(); // keep focus (and the caret) in the editable
    });
    menu.addEventListener('click', this.#onMenuClick);
    menu.addEventListener('mousemove', this.#onMenuHover);

    host.append(editable, menu);
  }

  /** True while an input method editor is composing. */
  get composing(): boolean {
    return this.#composing;
  }

  /** The serialised text: text plus each token's value. */
  get value(): string {
    return this.#serialize(this.editable);
  }

  set value(next: string) {
    this.#close();
    this.editable.replaceChildren(this.#parse(next));
    this.#tidy();
    this.#b.changed(false);
  }

  /** The tokens in document order. */
  get tokens(): ChatComposerTokenInfo[] {
    return [...this.editable.querySelectorAll(`[${TOKEN}]`)].flatMap((span) => {
      const info = this.#info.get(span);
      return info ? [{ ...info }] : [];
    });
  }

  /** Focuses the editable, keeping a caret already inside it, else at the end. */
  focus(options?: FocusOptions, atEnd = false): void {
    const existing = this.#range();
    this.editable.focus(options);
    if (existing && !atEnd) {
      this.#select(existing);
      return;
    }
    this.#caretAtEnd();
  }

  /** Inserts a token at the caret; returns its id. */
  insertToken(token: ChatComposerToken): string | undefined {
    if (this.#b.isDisabled() || !token.value) return undefined;
    const range = this.#ensureCaret();
    const span = this.#createToken(token);
    range.deleteContents();
    range.insertNode(span);
    const space = this.#doc.createTextNode(NBSP);
    span.after(space);
    const caret = this.#doc.createRange();
    caret.setStart(space, 1);
    caret.collapse(true);
    this.#select(caret);
    this.#tidy();
    this.#b.changed(true);
    void announce(fill(this.#b.strings().tokenAdded, { label: token.label }));
    return this.#info.get(span)?.id;
  }

  /** Inserts plain text at the caret. */
  insertText(text: string): void {
    if (this.#b.isDisabled() || !text) return;
    const clean = text.replace(/\r\n?/g, '\n');
    const max = this.#b.maxLength();
    const room = max == null ? clean : clean.slice(0, Math.max(0, max - this.value.length));
    if (!room) return;
    this.#ensureCaret();
    // execCommand keeps the native undo stack and fires `input`; it is text
    // only. Line breaks go through the DOM so every engine keeps them as text.
    if (!room.includes('\n') && this.#doc.queryCommandSupported?.('insertText')) {
      if (this.#doc.execCommand('insertText', false, room)) return;
    }
    this.#insertNode(this.#doc.createTextNode(room));
    this.#afterEdit();
    // Re-set the caret at the end of the text before it, after #tidy() adds
    // the trailing <br>: WebKit otherwise types the next character before
    // an inserted line break instead of after it.
    const caret = this.#range();
    if (!caret?.collapsed) return;
    const { startContainer: node, startOffset: offset } = caret;
    const last = node instanceof Text ? node : node.childNodes[offset - 1];
    if (!(last instanceof Text) || (last === node && offset !== last.length)) return;
    const end = this.#doc.createRange();
    end.setStart(last, last.length);
    end.collapse(true);
    this.#select(end);
  }

  /** Replaces a token with its value as text (a pasted block becomes editable again). */
  expandToken(id: string): void {
    const span = this.#find(id);
    if (!span) return;
    const text = this.#doc.createTextNode(this.#info.get(span)?.value ?? '');
    span.replaceWith(text);
    const caret = this.#doc.createRange();
    caret.setStart(text, text.length);
    caret.collapse(true);
    this.#select(caret);
    this.editable.normalize();
    this.#afterEdit();
  }

  /** Removes a token. */
  removeToken(id: string): void {
    const span = this.#find(id);
    if (span) this.#removeToken(span);
  }

  /** Applies the composer state (call after every composer update). */
  sync(state: { label: string; placeholder: string | undefined; disabled: boolean }): void {
    const editable = this.editable;
    editable.setAttribute('aria-label', state.label);
    this.#placeholder = state.placeholder;
    if (state.disabled !== this.#disabled) {
      this.#disabled = state.disabled;
      setEditable(editable, !state.disabled);
    }
    if (state.disabled) {
      editable.setAttribute('aria-disabled', 'true');
      this.#close();
    } else editable.removeAttribute('aria-disabled');
    editable.setAttribute('enterkeyhint', this.#b.sendKey() === 'enter' ? 'send' : 'enter');
    this.#syncAria();
  }

  /** Closes the suggestions (composer disconnected or sent). */
  close(): void {
    this.#dismissed = null;
    this.#close();
  }

  // ---------------------------------------------------------------------------
  // Serialisation

  #serialize(node: Node): string {
    let out = '';
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) {
        out += (child.textContent ?? '').replaceAll(NBSP, ' ');
      } else if (isToken(child)) {
        out += this.#info.get(child)?.value ?? child.dataset.value ?? '';
      } else if (child instanceof HTMLElement) {
        if (child.localName === 'br') {
          if (!child.hasAttribute(TRAIL)) out += '\n';
        } else if (child.localName === 'div' || child.localName === 'p') {
          // Blocks only appear where an engine lacks plaintext-only editing.
          if (out && !out.endsWith('\n')) out += '\n';
          out += this.#serialize(child);
        } else out += this.#serialize(child);
      }
    }
    return out;
  }

  #parse(value: string): DocumentFragment {
    const fragment = this.#doc.createDocumentFragment();
    const triggers = this.#triggerElements();
    let text = '';
    for (const part of value.split(/(\s+)/)) {
      if (!part) continue;
      const token = /^\s+$/.test(part) ? null : this.#deserialize(part, triggers);
      if (token) {
        if (text) fragment.append(text);
        text = '';
        fragment.append(this.#createToken(token));
      } else text += part;
    }
    if (text) fragment.append(text);
    return fragment;
  }

  #deserialize(word: string, triggers: readonly SuggestionsElement[]): ChatComposerToken | null {
    for (const el of triggers) {
      if (typeof el.deserialize === 'function') {
        const parsed = el.deserialize(word);
        if (parsed?.value === word) return parsed;
        continue;
      }
      const config = readTrigger(el);
      if (config.insert === 'text' || !word.startsWith(config.char)) continue;
      for (const item of readItems(el)) {
        const token = this.#tokenFor(config, item);
        if (token.value === word) return token;
      }
    }
    return null;
  }

  #tokenFor(config: TriggerConfig, item: ChatSuggestion): ChatComposerToken {
    const label = item.label ?? item.value;
    return {
      value: `${config.char}${item.value}`,
      label: config.showTrigger ? `${config.char}${label}` : label,
      color: config.color,
      ...item.token,
    };
  }

  // ---------------------------------------------------------------------------
  // DOM and selection helpers

  #createToken(token: ChatComposerToken): HTMLSpanElement {
    const doc = this.#doc;
    const span = doc.createElement('span');
    const id = `und-token-${String(++uid)}`;
    span.className = 'und-chat-composer-token';
    span.contentEditable = 'false';
    span.setAttribute(TOKEN, '');
    span.dataset.value = token.value;
    span.dataset.id = id;
    span.setAttribute('role', 'img');
    span.setAttribute('aria-label', token.label);
    if (token.color) span.dataset.color = token.color;
    if (token.title) span.title = token.title;
    const custom = token.render?.();
    if (custom) span.append(custom);
    else {
      const chip = doc.createElement('span');
      chip.className = 'und-chat-composer-chip';
      chip.textContent = token.label;
      span.append(chip);
    }
    this.#info.set(span, { ...token, id });
    return span;
  }

  #find(id: string): HTMLElement | undefined {
    return [...this.editable.querySelectorAll<HTMLElement>(`[${TOKEN}]`)].find(
      (span) => span.dataset.id === id,
    );
  }

  #selection(): Selection | null {
    const root = this.editable.getRootNode();
    if (root instanceof ShadowRoot) {
      const scoped = root as ShadowRoot & { getSelection?: () => Selection | null };
      if (typeof scoped.getSelection === 'function') return scoped.getSelection();
    }
    return this.#doc.getSelection();
  }

  /** The selection range when it lies inside the editable. */
  #range(): Range | null {
    const selection = this.#selection();
    if (!selection || selection.rangeCount === 0) return null;
    const range = selection.getRangeAt(0);
    return this.editable.contains(range.startContainer) &&
      this.editable.contains(range.endContainer)
      ? range
      : null;
  }

  #select(range: Range): void {
    const selection = this.#selection();
    if (!selection) return;
    selection.removeAllRanges();
    selection.addRange(range);
  }

  #caretAtEnd(): Range {
    const range = this.#doc.createRange();
    range.selectNodeContents(this.editable);
    const last = this.editable.lastChild;
    if (last && isTrail(last)) range.setEndBefore(last);
    range.collapse(false);
    this.#select(range);
    return range;
  }

  #ensureCaret(): Range {
    return this.#range() ?? this.#caretAtEnd();
  }

  #insertNode(node: Node): void {
    const range = this.#ensureCaret();
    range.deleteContents();
    range.insertNode(node);
    const caret = this.#doc.createRange();
    caret.setStartAfter(node);
    caret.collapse(true);
    this.#select(caret);
    // Merge text nodes so the trigger query lives in one node; the
    // selection range follows the merge (DOM normalize updates live ranges).
    this.editable.normalize();
  }

  /** Keeps a trailing line break visible and an emptied editable truly empty. */
  #tidy(): void {
    const editable = this.editable;
    for (const trail of editable.querySelectorAll(`[${TRAIL}]`)) trail.remove();
    const value = this.value;
    if (value === '' && !editable.querySelector(`[${TOKEN}]`)) {
      if (editable.childNodes.length > 0) editable.replaceChildren();
    } else if (value.endsWith('\n')) {
      const br = this.#doc.createElement('br');
      br.setAttribute(TRAIL, '');
      editable.append(br);
    }
  }

  #afterEdit(): void {
    this.#tidy();
    this.#b.changed(true);
    this.#detect();
  }

  #removeToken(span: HTMLElement): void {
    const label = this.#info.get(span)?.label ?? '';
    const next = span.nextSibling;
    const caret = this.#doc.createRange();
    if (next instanceof Text && next.data.startsWith(NBSP)) next.deleteData(0, 1);
    const parent = span.parentNode;
    const index = parent ? [...parent.childNodes].indexOf(span) : 0;
    span.remove();
    if (parent) {
      caret.setStart(parent, Math.min(index, parent.childNodes.length));
      caret.collapse(true);
      this.#select(caret);
    }
    this.editable.normalize();
    this.#tidy();
    this.#b.changed(true);
    void announce(fill(this.#b.strings().tokenRemoved, { label }));
  }

  /** Backspace or Delete next to a token removes the whole token. */
  #tokenKey(event: KeyboardEvent): boolean {
    const range = this.#range();
    if (!range?.collapsed) return false;
    const { startContainer: node, startOffset: offset } = range;
    const back = event.key === 'Backspace';
    let target: Node | null | undefined;
    if (node instanceof Text) {
      if (back) {
        if (offset === 0) target = node.previousSibling;
        else if (offset === 1 && node.data[0] === NBSP && isToken(node.previousSibling))
          target = node.previousSibling;
      } else if (offset === node.length) target = node.nextSibling;
    } else {
      target = node.childNodes[back ? offset - 1 : offset];
    }
    if (!isToken(target)) return false;
    event.preventDefault();
    this.#removeToken(target);
    return true;
  }

  // ---------------------------------------------------------------------------
  // Triggers and the suggestions listbox

  #triggerElements(): SuggestionsElement[] {
    return [...this.#b.host.children].filter(
      (child): child is SuggestionsElement =>
        child.localName === 'und-chat-suggestions' && !child.hasAttribute('disabled'),
    );
  }

  get #visible(): boolean {
    return this.#active !== null && !this.#hidden;
  }

  #detect(): void {
    if (this.#composing || this.#b.isDisabled()) return;
    const triggers = this.#triggerElements().map(readTrigger);
    const range = this.#range();
    if (triggers.length === 0 || !range?.collapsed || !(range.startContainer instanceof Text)) {
      this.#dismissed = null;
      this.#close();
      return;
    }
    const node = range.startContainer;
    const found = findActive(node.data.slice(0, range.startOffset), triggers);
    if (!found) {
      this.#dismissed = null;
      this.#close();
      return;
    }
    const dismissed = this.#dismissed;
    if (
      dismissed &&
      dismissed.char === found.config.char &&
      dismissed.start === found.start &&
      dismissed.node === node &&
      found.query.startsWith(dismissed.query)
    ) {
      return;
    }
    this.#dismissed = null;
    const active = this.#active;
    if (
      !active ||
      active.config.el !== found.config.el ||
      active.start !== found.start ||
      active.node !== node
    ) {
      this.#active = { config: found.config, node, start: found.start, query: found.query };
      this.#hidden = false;
      this.#items = [];
      this.#highlight = -1;
      const anchor = this.#doc.createRange();
      anchor.setStart(node, found.start);
      anchor.collapse(true);
      this.#anchor = anchor;
      this.#search();
    } else if (active.query !== found.query) {
      active.query = found.query;
      this.#search();
    }
  }

  #search(): void {
    const active = this.#active;
    if (!active) return;
    clearTimeout(this.#timer);
    const request = ++this.#request;
    const { config, query } = active;
    const el = config.el as SuggestionsElement;
    const run = (result: unknown): void => {
      if (result && typeof (result as Promise<unknown>).then === 'function') {
        this.#loading = true;
        this.#render();
        (result as Promise<readonly ChatSuggestion[]>).then(
          (items) => {
            this.#apply(request, items);
          },
          () => {
            this.#apply(request, []);
          },
        );
      } else this.#apply(request, result as readonly ChatSuggestion[]);
    };
    let responded = false;
    let response: unknown;
    this.#b.emit(
      'und-chat-trigger',
      {
        trigger: config.char,
        query,
        suggestions: el,
        respond: (result: readonly ChatSuggestion[] | Promise<readonly ChatSuggestion[]>) => {
          if (responded) return;
          responded = true;
          response = result;
        },
      },
      false,
    );
    if (responded) {
      run(response);
      return;
    }
    const source: ChatSuggestionSource | undefined =
      typeof el.source === 'function' ? el.source.bind(el) : undefined;
    if (!source) {
      run(staticSearch(readItems(el), query));
      return;
    }
    if (config.debounce > 0) {
      this.#loading = true;
      this.#render();
      this.#timer = setTimeout(() => {
        if (request === this.#request) run(source(query));
      }, config.debounce);
    } else run(source(query));
  }

  #apply(request: number, result: readonly ChatSuggestion[] | null | undefined): void {
    const active = this.#active;
    if (request !== this.#request || !active) return;
    const items = Array.isArray(result) ? [...(result as ChatSuggestion[])] : [];
    this.#items = items;
    this.#loading = false;
    this.#highlight = items.findIndex((item) => !item.disabled);
    this.#hidden = active.config.multiWord && active.config.emptyText == null && items.length === 0;
    this.#render();
  }

  #optionId(index: number): string {
    return `${this.#id}-option-${String(index)}`;
  }

  #render(): void {
    const active = this.#active;
    if (!active || this.#hidden) {
      this.#hide();
      return;
    }
    const strings = this.#b.strings();
    const listbox = this.#listbox;
    listbox.setAttribute('aria-label', active.config.label ?? strings.suggestions);
    const doc = this.#doc;
    const rows: Node[] = [];
    let group: HTMLElement | null = null;
    let groupName: string | undefined;
    this.#items.forEach((item, index) => {
      const option = doc.createElement('div');
      option.id = this.#optionId(index);
      option.className = 'und-chat-composer-option';
      option.setAttribute('role', 'option');
      option.dataset.index = String(index);
      option.setAttribute('aria-selected', String(index === this.#highlight));
      if (item.disabled) option.setAttribute('aria-disabled', 'true');
      const label = doc.createElement('span');
      label.className = 'und-chat-composer-option-label';
      label.textContent = item.label ?? item.value;
      option.append(label);
      if (item.description) {
        const description = doc.createElement('span');
        description.className = 'und-chat-composer-option-description';
        description.textContent = item.description;
        option.append(description);
      }
      if (item.group !== groupName) {
        groupName = item.group;
        group = null;
        if (groupName) {
          group = doc.createElement('div');
          group.setAttribute('role', 'group');
          group.setAttribute('aria-label', groupName);
          const heading = doc.createElement('div');
          heading.className = 'und-chat-composer-group';
          heading.setAttribute('aria-hidden', 'true');
          heading.textContent = groupName;
          group.append(heading);
          rows.push(group);
        }
      }
      if (group) group.append(option);
      else rows.push(option);
    });
    listbox.replaceChildren(...rows);
    listbox.hidden = rows.length === 0;
    const message = this.#loading
      ? (active.config.loadingText ?? strings.searching)
      : this.#items.length === 0
        ? (active.config.emptyText ?? strings.noResults)
        : '';
    this.#message.textContent = this.#loading || this.#items.length === 0 ? message : '';
    this.#message.hidden = this.#message.textContent === '';
    listbox.setAttribute('aria-busy', String(this.#loading));
    if (this.#loading) {
      listbox.replaceChildren();
      listbox.hidden = true;
    }
    if (listbox.hidden && this.#message.hidden) {
      this.#hide();
      return;
    }
    this.#show();
    this.#syncAria();
    this.#scrollHighlight();
  }

  #show(): void {
    const menu = this.menu;
    if (!this.#shown) {
      this.#shown = true;
      if (supportsPopover(menu)) {
        try {
          menu.showPopover();
        } catch {
          // Disconnected: nothing to show.
        }
      } else menu.hidden = false;
      const view = this.#doc.defaultView;
      view?.addEventListener('scroll', this.#place, { capture: true, passive: true });
      view?.addEventListener('resize', this.#place);
      view?.visualViewport?.addEventListener('resize', this.#place);
      view?.visualViewport?.addEventListener('scroll', this.#place);
    }
    this.#place();
  }

  #hide(): void {
    const menu = this.menu;
    if (this.#shown) {
      this.#shown = false;
      if (supportsPopover(menu)) {
        try {
          menu.hidePopover();
        } catch {
          // Already hidden.
        }
      } else menu.hidden = true;
      const view = this.#doc.defaultView;
      view?.removeEventListener('scroll', this.#place, { capture: true });
      view?.removeEventListener('resize', this.#place);
      view?.visualViewport?.removeEventListener('resize', this.#place);
      view?.visualViewport?.removeEventListener('scroll', this.#place);
    }
    this.#syncAria();
  }

  #close(): void {
    clearTimeout(this.#timer);
    this.#request++;
    this.#active = null;
    this.#anchor = null;
    this.#items = [];
    this.#highlight = -1;
    this.#loading = false;
    this.#hidden = false;
    this.#hide();
  }

  /** Above the trigger character, start-aligned; flips below when there is no room. */
  #place = (): void => {
    if (!this.#shown) return;
    const menu = this.menu;
    const view = this.#doc.defaultView;
    if (!view) return;
    let rect: DOMRect | undefined = this.#anchor?.getClientRects()[0];
    if (!rect || (rect.width === 0 && rect.height === 0 && rect.top === 0 && rect.left === 0)) {
      rect = this.editable.getBoundingClientRect();
    }
    const viewport = view.visualViewport;
    const top0 = viewport?.offsetTop ?? 0;
    const left0 = viewport?.offsetLeft ?? 0;
    const width = viewport?.width ?? view.innerWidth;
    const height = viewport?.height ?? view.innerHeight;
    const box = menu.getBoundingClientRect();
    const rtl = view.getComputedStyle(this.editable).direction === 'rtl';
    const above = rect.top - top0 - GAP - MARGIN;
    const below = top0 + height - rect.bottom - GAP - MARGIN;
    const top =
      box.height <= above || above >= below ? rect.top - GAP - box.height : rect.bottom + GAP;
    let left = rtl ? rect.right - box.width : rect.left;
    left = Math.min(left, left0 + width - box.width - MARGIN);
    left = Math.max(left, left0 + MARGIN);
    menu.style.setProperty('top', `${String(Math.max(top, top0 + MARGIN))}px`);
    menu.style.setProperty('left', `${String(left)}px`);
  };

  #syncAria(): void {
    const editable = this.editable;
    const hasTriggers = this.#triggerElements().length > 0;
    if (!hasTriggers) {
      editable.setAttribute('role', 'textbox');
      editable.setAttribute('aria-multiline', 'true');
      if (this.#placeholder) editable.setAttribute('aria-placeholder', this.#placeholder);
      else editable.removeAttribute('aria-placeholder');
      for (const name of [
        'aria-haspopup',
        'aria-expanded',
        'aria-controls',
        'aria-activedescendant',
        'aria-autocomplete',
      ]) {
        editable.removeAttribute(name);
      }
      return;
    }
    const open = this.#shown && !this.#b.isDisabled();
    editable.setAttribute('role', 'combobox');
    // aria-multiline and aria-placeholder are not allowed on a combobox.
    editable.removeAttribute('aria-multiline');
    editable.removeAttribute('aria-placeholder');
    editable.setAttribute('aria-haspopup', 'listbox');
    editable.setAttribute('aria-autocomplete', 'list');
    editable.setAttribute('aria-expanded', String(open));
    if (open) editable.setAttribute('aria-controls', this.#id);
    else editable.removeAttribute('aria-controls');
    if (open && this.#highlight >= 0 && !this.#loading && this.#items.length > 0) {
      editable.setAttribute('aria-activedescendant', this.#optionId(this.#highlight));
    } else editable.removeAttribute('aria-activedescendant');
  }

  #highlightTo(index: number): void {
    if (index === this.#highlight) return;
    this.#highlight = index;
    for (const option of this.#listbox.querySelectorAll<HTMLElement>('[role="option"]')) {
      option.setAttribute('aria-selected', String(option.dataset.index === String(index)));
    }
    this.#syncAria();
    this.#scrollHighlight();
  }

  #scrollHighlight(): void {
    if (this.#highlight < 0) return;
    const option = this.#listbox.querySelector<HTMLElement>(
      `[data-index="${String(this.#highlight)}"]`,
    );
    if (!option) return;
    const menu = this.menu;
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < menu.scrollTop) menu.scrollTop = top;
    else if (bottom > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = bottom - menu.clientHeight;
  }

  #step(delta: 1 | -1): void {
    const count = this.#items.length;
    let index = this.#highlight;
    for (let i = 0; i < count; i++) {
      index = (index + delta + count) % count;
      if (!this.#items[index]?.disabled) {
        this.#highlightTo(index);
        return;
      }
    }
  }

  #choose(index: number): void {
    const active = this.#active;
    const item = this.#items[index];
    if (!active || !item || item.disabled) return;
    const config = active.config;
    const detail = {
      trigger: config.char,
      query: active.query,
      item,
      token: this.#tokenFor(config, item),
      insert: config.insert,
    };
    const proceed = this.#b.emit('und-chat-select', detail, true);
    this.#close();
    if (!proceed) return;
    // Remove the trigger and its query, then insert at that point.
    const { node, start } = active;
    if (node.isConnected) {
      const range = this.#range();
      const end =
        range?.startContainer === node
          ? range.startOffset
          : Math.min(node.length, start + config.char.length + active.query.length);
      node.deleteData(start, Math.max(0, end - start));
      const caret = this.#doc.createRange();
      caret.setStart(node, start);
      caret.collapse(true);
      this.#select(caret);
    }
    if (detail.insert === 'text') this.insertText(`${detail.token.value} `);
    else this.insertToken(detail.token);
  }

  /** Keys for the open listbox; returns true when the key was consumed. */
  #menuKey(event: KeyboardEvent): boolean {
    const active = this.#active;
    if (!active) return false;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      const dismissed = {
        char: active.config.char,
        start: active.start,
        query: active.query,
        node: active.node,
      };
      this.#close();
      this.#dismissed = dismissed;
      return true;
    }
    const pickable = !this.#loading && this.#items.some((item) => !item.disabled);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (pickable) this.#step(event.key === 'ArrowDown' ? 1 : -1);
      return true;
    }
    if ((event.key === 'Enter' || event.key === 'Tab') && pickable && this.#highlight >= 0) {
      if (event.shiftKey && event.key === 'Tab') return false;
      event.preventDefault();
      this.#choose(this.#highlight);
      return true;
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // Event handlers

  #onKeydown = (event: KeyboardEvent): void => {
    if (this.#b.isDisabled()) {
      if (event.key === 'Enter') event.preventDefault();
      return;
    }
    // IME: keys that confirm or navigate a composition belong to the IME.
    if (event.isComposing || event.keyCode === 229 || this.#composing) return;
    if (this.#visible && this.#menuKey(event)) return;
    if (event.defaultPrevented) return;
    if ((event.key === 'Backspace' || event.key === 'Delete') && this.#tokenKey(event)) return;
    if (event.key !== 'Enter') return;
    const mod = event.ctrlKey || event.metaKey;
    const sendKey = this.#b.sendKey();
    const send =
      sendKey === 'enter'
        ? !event.shiftKey && !mod && !event.altKey
        : sendKey === 'mod-enter'
          ? mod && !event.shiftKey && !event.altKey
          : false;
    event.preventDefault();
    if (send) {
      this.close();
      this.#b.submit();
      return;
    }
    this.insertText('\n');
  };

  #onKeyup = (event: KeyboardEvent): void => {
    if (this.#active && /^(Arrow(Left|Right)|Home|End)$/.test(event.key)) this.#detect();
  };

  #onBeforeInput = (event: InputEvent): void => {
    if (this.#b.isDisabled()) {
      event.preventDefault();
      return;
    }
    const type = event.inputType;
    if (type.startsWith('format') || type === 'insertFromPasteAsQuotation') {
      event.preventDefault();
      return;
    }
    if (type === 'insertParagraph' || type === 'insertLineBreak') {
      // Soft keyboards that skip keydown for Return land here.
      event.preventDefault();
      if (this.#visible && this.#highlight >= 0 && !this.#loading) {
        this.#choose(this.#highlight);
        return;
      }
      if (type === 'insertParagraph' && this.#b.sendKey() === 'enter' && !this.#composing) {
        this.close();
        this.#b.submit();
        return;
      }
      this.insertText('\n');
      return;
    }
    const max = this.#b.maxLength();
    if (
      max != null &&
      type === 'insertText' &&
      event.data &&
      this.value.length + event.data.length > max
    ) {
      event.preventDefault();
    }
  };

  #onInput = (event: Event): void => {
    this.#tidy();
    this.#b.changed(true);
    if ((event as InputEvent).isComposing || this.#composing) return;
    this.#detect();
  };

  #onPaste = (event: ClipboardEvent): void => {
    event.preventDefault();
    if (this.#b.isDisabled()) return;
    const data = event.clipboardData;
    if (!data) return;
    const files = [...data.files];
    if (files.length > 0) {
      this.#b.emit('und-chat-files', { files }, false);
      return;
    }
    const text = data.getData('text/plain').replace(/\r\n?/g, '\n');
    if (!text) return;
    const threshold = this.#b.pasteThreshold();
    if (threshold != null && text.length > threshold) {
      const strings = this.#b.strings();
      const lines = text.split('\n').length;
      const token: ChatComposerToken = {
        value: text,
        label: fill(lines === 1 ? strings.pastedChars : strings.pastedLines, {
          lines,
          chars: text.length,
        }),
        color: 'gray',
        title: text.length > 500 ? `${text.slice(0, 500)}…` : text,
      };
      if (this.#b.emit('und-chat-paste', { text, token }, true)) {
        this.insertToken(token);
        return;
      }
    }
    this.insertText(text);
  };

  #onDragOver = (event: DragEvent): void => {
    const types = event.dataTransfer?.types ?? [];
    if ([...types].includes('Files') || [...types].includes('text/plain')) event.preventDefault();
  };

  #onDrop = (event: DragEvent): void => {
    event.preventDefault();
    if (this.#b.isDisabled()) return;
    const data = event.dataTransfer;
    if (!data) return;
    const files = [...data.files];
    if (files.length > 0) {
      this.#b.emit('und-chat-files', { files }, false);
      return;
    }
    const text = data.getData('text/plain');
    if (!text) return;
    const doc = this.#doc as Document & {
      caretPositionFromPoint?: (
        x: number,
        y: number,
      ) => { offsetNode: Node; offset: number } | null;
    };
    const position = doc.caretPositionFromPoint?.(event.clientX, event.clientY);
    const range = position
      ? doc.createRange()
      : doc.caretRangeFromPoint?.(event.clientX, event.clientY);
    if (position && range) range.setStart(position.offsetNode, position.offset);
    this.editable.focus();
    if (range && this.editable.contains(range.startContainer)) {
      range.collapse(true);
      this.#select(range);
    }
    this.insertText(text);
  };

  #onClick = (): void => {
    if (this.#active) this.#detect();
  };

  #onBlur = (): void => {
    this.#dismissed = null;
    this.#close();
  };

  #onMenuClick = (event: MouseEvent): void => {
    const option = (event.target as Element | null)?.closest<HTMLElement>('[role="option"]');
    if (!option) return;
    this.#choose(Number(option.dataset.index));
  };

  #onMenuHover = (event: MouseEvent): void => {
    const option = (event.target as Element | null)?.closest<HTMLElement>('[role="option"]');
    if (!option || option.getAttribute('aria-disabled') === 'true') return;
    this.#highlightTo(Number(option.dataset.index));
  };
}

/** Light-DOM styles of the token editor and its suggestions listbox. */
export const chatComposerEditorStyles = css`
  @layer und.components {
    :where(und-chat-composer) > .und-chat-composer-editor {
      box-sizing: border-box;
      display: block;
      inline-size: 100%;
      min-block-size: var(--und-chat-composer-min-height, 1.375rem);
      max-block-size: var(--und-chat-composer-max-height, 11rem);
      margin: 0;
      padding: 0 var(--und-space-1, 0.25rem);
      overflow-y: auto;
      color: inherit;
      caret-color: var(--und-accent-solid, #4a45d1);
      font: inherit;
      /* Astryx sets the composer line at 22px. */
      line-height: 1.375rem;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
      outline: none;
      unicode-bidi: plaintext;
    }

    :where(und-chat-composer) > .und-chat-composer-editor[aria-disabled='true'] {
      cursor: not-allowed;
    }

    /* 16px text on touch screens, so iOS does not zoom on focus. */
    @media (pointer: coarse) {
      :where(und-chat-composer) > .und-chat-composer-editor {
        font-size: max(1rem, 16px);
      }
    }

    @media (pointer: coarse) {
      @supports (-webkit-touch-callout: none) {
        /* iOS zooms into focused text under 16px. */
        :where(und-chat-composer) > .und-chat-composer-editor {
          font-size: max(1rem, 1em);
        }
      }
    }

    :where(und-chat-composer) .und-chat-composer-token {
      display: inline-flex;
      align-items: center;
      block-size: 1lh;
      vertical-align: top;
      user-select: all;
    }

    :where(und-chat-composer) .und-chat-composer-chip {
      --_bg: var(--und-badge-neutral-bg, var(--und-tone-gray-bg, #e2e2e2));
      --_fg: var(--und-tone-gray-fg, #1b1b1b);

      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      max-inline-size: 16rem;
      min-block-size: var(--und-badge-height, var(--und-space-5, 1.25rem));
      padding-inline: var(--und-space-2, 0.5rem);
      overflow: hidden;
      border-radius: var(--und-badge-radius, var(--und-radius-full, 9999px));
      background-color: var(--und-badge-bg, var(--_bg));
      color: var(--und-badge-fg, var(--_fg));
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: 1.6667;
      text-overflow: ellipsis;
      white-space: nowrap;
      unicode-bidi: plaintext;
    }

    :where(und-chat-composer) [data-color='blue'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-blue-bg, #b9d7ff);
      --_fg: var(--und-tone-blue-fg, #003978);
    }

    :where(und-chat-composer) [data-color='cyan'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-cyan-bg, #9ae2f4);
      --_fg: var(--und-tone-cyan-fg, #004351);
    }

    :where(und-chat-composer) [data-color='gray'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-gray-bg, #e2e2e2);
      --_fg: var(--und-tone-gray-fg, #1b1b1b);
    }

    :where(und-chat-composer) [data-color='green'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-green-bg, #bce0bb);
      --_fg: var(--und-tone-green-fg, #00490b);
    }

    :where(und-chat-composer) [data-color='orange'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-orange-bg, #ffc7a1);
      --_fg: var(--und-tone-orange-fg, #622700);
    }

    :where(und-chat-composer) [data-color='pink'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-pink-bg, #ffc0d7);
      --_fg: var(--und-tone-pink-fg, #70003f);
    }

    :where(und-chat-composer) [data-color='purple'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-purple-bg, #f7d5ff);
      --_fg: var(--und-tone-purple-fg, #5c0e6c);
    }

    :where(und-chat-composer) [data-color='red'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-red-bg, #ffc4be);
      --_fg: var(--und-tone-red-fg, #76000c);
    }

    :where(und-chat-composer) [data-color='teal'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-teal-bg, #a9e2d6);
      --_fg: var(--und-tone-teal-fg, #00463d);
    }

    :where(und-chat-composer) [data-color='yellow'] > .und-chat-composer-chip {
      --_bg: var(--und-tone-yellow-bg, #fae19e);
      --_fg: var(--und-tone-yellow-fg, #4b3900);
    }

    :where(und-chat-composer) > .und-chat-composer-menu {
      position: fixed;
      inset: auto;
      z-index: var(--und-z-popover, 1000);
      box-sizing: border-box;
      min-inline-size: 180px;
      max-inline-size: min(24rem, calc(100vw - 1rem));
      max-block-size: 240px;
      margin: 0;
      padding: var(--und-space-1, 0.25rem);
      overflow-y: auto;
      overscroll-behavior: contain;
      border: 0;
      border-radius: var(--und-radius-container, var(--und-shape-popover, 0.75rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1b1d22);
      box-shadow: var(--und-shadow-2, 0 4px 12px rgb(0 0 0 / 15%));
      font-family: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-text-body-sm-lh, 1.45);
    }

    :where(und-chat-composer) > .und-chat-composer-menu[hidden],
    :where(und-chat-composer) > .und-chat-composer-menu[popover]:not(:popover-open) {
      display: none;
    }

    :where(und-chat-composer) .und-chat-composer-option {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: center;
      inline-size: 100%;
      padding: var(--und-space-2, 0.5rem);
      border-radius: var(--und-radius-element, var(--und-shape-control, 0.625rem));
      cursor: pointer;
      text-align: start;
      user-select: none;
    }

    :where(und-chat-composer) .und-chat-composer-option[aria-selected='true'] {
      background: var(--und-bg-hover, #0000000d);
    }

    :where(und-chat-composer) .und-chat-composer-option[aria-disabled='true'] {
      cursor: default;
      opacity: 0.5;
    }

    :where(und-chat-composer) .und-chat-composer-option-label,
    :where(und-chat-composer) .und-chat-composer-option-description {
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    :where(und-chat-composer) .und-chat-composer-option-description,
    :where(und-chat-composer) .und-chat-composer-group,
    :where(und-chat-composer) .und-chat-composer-menu-message {
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-text-caption-lh, 1.6667);
    }

    :where(und-chat-composer) .und-chat-composer-group {
      padding: var(--und-space-2, 0.5rem) var(--und-space-2, 0.5rem) var(--und-space-1, 0.25rem);
      user-select: none;
    }

    :where(und-chat-composer) .und-chat-composer-menu-message {
      padding: var(--und-space-3, 0.75rem);
      text-align: center;
    }

    :where(und-chat-composer) .und-chat-composer-menu-message[hidden],
    :where(und-chat-composer) .und-chat-composer-listbox[hidden] {
      display: none;
    }

    @media (pointer: coarse) {
      :where(und-chat-composer) .und-chat-composer-option {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      :where(und-chat-composer) > .und-chat-composer-menu {
        border: 1px solid CanvasText;
      }

      :where(und-chat-composer) .und-chat-composer-chip {
        border: 1px solid CanvasText;
      }

      :where(und-chat-composer) .und-chat-composer-option[aria-selected='true'] {
        forced-color-adjust: none;
        background: Highlight;
        color: HighlightText;
      }
    }
  }
`;
