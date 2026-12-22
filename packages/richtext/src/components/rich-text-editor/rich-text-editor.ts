/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '@und-ui/core/base/UndElement';
import { LocaleDirController } from '@und-ui/core/controllers/locale-dir';
import { isServer } from '@und-ui/core/utils/ssr-safe';
import {
  cleanHref,
  sanitizeHtml,
  sanitizeNode,
  textToFragment,
  toHtml,
  toMarkdown,
} from '../../sanitize.js';
import { contentStyles, editorStyles } from './rich-text-editor.styles.js';

export interface RichTextStrings {
  toolbar: string;
  bold: string;
  italic: string;
  underline: string;
  strike: string;
  code: string;
  link: string;
  heading2: string;
  heading3: string;
  paragraph: string;
  blockType: string;
  undo: string;
  redo: string;
  bulletList: string;
  numberedList: string;
  quote: string;
  linkUrl: string;
  apply: string;
  removeLink: string;
  cancel: string;
  invalidUrl: string;
  required: string;
}

const strings: RichTextStrings = {
  toolbar: 'Formatting',
  bold: 'Bold',
  italic: 'Italic',
  underline: 'Underline',
  strike: 'Strikethrough',
  code: 'Code',
  link: 'Link',
  heading2: 'Heading',
  heading3: 'Subheading',
  paragraph: 'Paragraph',
  blockType: 'Text style',
  undo: 'Undo',
  redo: 'Redo',
  bulletList: 'Bulleted list',
  numberedList: 'Numbered list',
  quote: 'Quote',
  linkUrl: 'Link address',
  apply: 'Apply',
  removeLink: 'Remove link',
  cancel: 'Cancel',
  invalidUrl: 'Enter a web address such as https://example.com',
  required: 'Enter some text.',
};

/** Replaces some built-in English strings of `und-rich-text-editor`. Unknown keys and non-strings are ignored. */
export function setRichTextStrings(next: Partial<RichTextStrings>): void {
  for (const key of Object.keys(strings) as (keyof RichTextStrings)[]) {
    const value: unknown = Object.hasOwn(next, key) ? next[key] : undefined;
    if (typeof value === 'string') strings[key] = value;
  }
}

type Tool =
  | 'undo'
  | 'redo'
  | 'bold'
  | 'italic'
  | 'underline'
  | 'strike'
  | 'code'
  | 'link'
  | 'h2'
  | 'h3'
  | 'ul'
  | 'ol'
  | 'quote';

// Icon paths from Lucide (ISC licence), 24px grid, 2px stroke.
const ICONS: Record<Tool, string> = {
  undo: 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11',
  redo: 'm15 14 5-5-5-5M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13',
  bold: 'M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8',
  italic: 'M19 4h-9M14 20H5M15 4 9 20',
  underline: 'M6 4v6a6 6 0 0 0 12 0V4M4 20h16',
  strike: 'M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16',
  code: 'm16 18 6-6-6-6M8 6l-6 6 6 6',
  link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  h2: 'M4 12h8M4 18V6M12 18V6M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1',
  h3: 'M4 12h8M4 18V6M12 18V6M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2',
  ul: 'M3 12h.01M3 18h.01M3 6h.01M8 12h13M8 18h13M8 6h13',
  ol: 'M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1',
  quote:
    'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
};

/** Toolbar groups, separated visually (the block-type picker is its own group). */
const GROUPS: (Tool | 'block')[][] = [
  ['undo', 'redo'],
  ['block'],
  ['bold', 'italic', 'underline', 'strike', 'code', 'link'],
];

/** Block types in the picker: a value is a block tool, or `p` for a paragraph. */
const BLOCKS: ['p' | Tool, keyof RichTextStrings][] = [
  ['p', 'paragraph'],
  ['h2', 'heading2'],
  ['h3', 'heading3'],
  ['quote', 'quote'],
  ['ul', 'bulletList'],
  ['ol', 'numberedList'],
];

const PILCROW = 'M13 4v16M17 4v16M19 4H9.5a4.5 4.5 0 0 0 0 9H13';
const CARET = 'm6 9 6 6 6-6';

const LABEL: Record<Tool, keyof RichTextStrings> = {
  undo: 'undo',
  redo: 'redo',
  bold: 'bold',
  italic: 'italic',
  underline: 'underline',
  strike: 'strike',
  code: 'code',
  link: 'link',
  h2: 'heading2',
  h3: 'heading3',
  ul: 'bulletList',
  ol: 'numberedList',
  quote: 'quote',
};

const SHORTCUT: Partial<Record<Tool, string>> = {
  undo: 'Control+Z',
  redo: 'Control+Shift+Z',
  bold: 'Control+B',
  italic: 'Control+I',
  underline: 'Control+U',
  strike: 'Control+Shift+X',
  code: 'Control+E',
  link: 'Control+K',
};

const INLINE_TAG: Partial<Record<Tool, string>> = {
  bold: 'strong,b',
  italic: 'em,i',
  underline: 'u',
  strike: 's,strike,del',
  code: 'code',
  link: 'a',
};

/** Block shortcuts typed at the start of a paragraph, then a space. */
const BLOCK_SHORTCUTS: [RegExp, Tool | 'pre'][] = [
  [/^#{1,2}$/, 'h2'],
  [/^#{3,6}$/, 'h3'],
  [/^[-*+]$/, 'ul'],
  [/^1[.)]$/, 'ol'],
  [/^>$/, 'quote'],
  [/^```$/, 'pre'],
];

/** Inline shortcuts completed by their closing mark. */
const INLINE_SHORTCUTS: [RegExp, string][] = [
  [/\*\*([^*\s](?:[^*]*[^*\s])?)\*\*$/, 'strong'],
  [/~~([^~\s](?:[^~]*[^~\s])?)~~$/, 's'],
  [/`([^`]+)`$/, 'code'],
  [/(?:^|[^*\w])\*([^*\s](?:[^*]*[^*\s])?)\*$/, 'em'],
  [/(?:^|\W)_([^_\s](?:[^_]*[^_\s])?)_$/, 'em'],
];

const URL_AT_END = /(?:https?:\/\/|www\.)[^\s<>"]+$/i;

let counter = 0;

/**
 * A small rich text editor: a formatting toolbar (bold, italic, underline,
 * strikethrough, inline code, link, headings, quote, lists), Markdown
 * shortcuts as you type (`## `, `- `, `1. `, `> `, `**bold**`, `` `code` ``),
 * autolinked URLs and native undo.
 *
 * Security first: pasted, dropped and assigned HTML goes through an
 * allowlist sanitizer that rebuilds clean nodes (no HTML-string sinks, safe
 * link URLs only, Trusted Types friendly), and `value` is always sanitized
 * HTML. The editable area is light DOM (ADR 0002), so selection, spell
 * checking and assistive technology work as in a plain contenteditable.
 *
 * Form-associated: submits the sanitized HTML under `name`, and the Markdown
 * under `markdown-name` when set.
 *
 * @summary A small, security-first rich text editor with Markdown shortcuts.
 * @tag und-rich-text-editor
 *
 * @csspart toolbar - The formatting toolbar.
 * @csspart button - Each toolbar button.
 * @csspart link-form - The link address form.
 *
 * @cssprop [--und-rich-text-min-height] - Minimum block size of the editing area (default 8rem).
 * @cssprop [--und-rich-text-max-height] - Maximum block size before the editing area scrolls.
 *
 * @fires input - The content changed.
 * @fires change - The content changed and the editor lost focus.
 */
export class UndRichTextEditor extends UndElement {
  static override tagName = 'und-rich-text-editor';
  static formAssociated = true;
  static override styles = editorStyles;

  static override properties = {
    label: {},
    description: {},
    placeholder: {},
    name: { reflect: true },
    markdownName: { attribute: 'markdown-name' },
    value: { noAccessor: true },
    disabled: { type: Boolean, reflect: true },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
    required: { type: Boolean, reflect: true },
    noToolbar: { type: Boolean, attribute: 'no-toolbar' },
  };

  /**
   * Accessible name (and visible label) of the editing area.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the label (read as the editing area's description).
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Text shown while the editor is empty.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Form field name for the sanitized HTML.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Form field name for the Markdown version (optional).
   * @attr markdown-name
   */
  declare markdownName: string | undefined;

  /**
   * Disables editing and the toolbar. A disabled ancestor fieldset also disables it.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Shows the content without allowing edits.
   * @attr readonly
   */
  declare readOnly: boolean;

  /**
   * Requires some text before the form submits.
   * @attr required
   */
  declare required: boolean;

  /**
   * Hides the toolbar (keyboard shortcuts and Markdown shortcuts still work).
   * @attr no-toolbar
   */
  declare noToolbar: boolean;

  #editor: HTMLElement | undefined;
  #labelEl: HTMLElement | undefined;
  #descEl: HTMLElement | undefined;
  /** True once the content was edited, so undo and redo have something to do. */
  #canUndo = false;
  #value = '';
  #default: string | undefined;
  #range: Range | undefined;
  #escape: Node | undefined;
  #active = new Set<Tool>();
  #linkOpen = false;
  #linkError = false;
  #focusIndex = 0;
  #changedSinceFocus = false;
  #fieldsetDisabled = false;
  readonly #id = `und-rte-${++counter}`;
  readonly #locale = new LocaleDirController(this);

  constructor() {
    super();
    this.disabled = false;
    this.readOnly = false;
    this.required = false;
    this.noToolbar = false;
  }

  /**
   * The content as sanitized HTML. Setting it sanitizes the input (never
   * trust it), so assigning user or server HTML is safe.
   * @attr value
   */
  get value(): string {
    return this.#editor ? this.#serialize().html : this.#value;
  }

  set value(next: string | null | undefined) {
    const value = next ?? '';
    // The first value (attribute or property) is what form reset restores.
    this.#default ??= value;
    this.#value = value;
    // A framework writing back the value it just read (v-model, controlled React)
    // must not reload the content, or the caret jumps to the start.
    if (this.#editor && value !== this.#serialize().html) this.#load(value);
  }

  /** The content as Markdown (CommonMark plus `~~strikethrough~~`). */
  get markdown(): string {
    return this.#serialize().markdown;
  }

  /** The form the editor belongs to. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** The editable element (light DOM). */
  get editor(): HTMLElement | undefined {
    return this.#editor;
  }

  override focus(options?: FocusOptions): void {
    this.#editor?.focus(options);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptContentStyles(this);
    if (!this.#editor) this.#build();
    document.addEventListener('selectionchange', this.#onSelectionChange);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('selectionchange', this.#onSelectionChange);
  }

  #build(): void {
    const label = document.createElement('div');
    label.className = 'und-rte__label';
    label.id = `${this.#id}-label`;
    label.slot = 'label';
    label.addEventListener('click', () => this.focus());
    const desc = document.createElement('div');
    desc.className = 'und-rte__description';
    desc.id = `${this.#id}-description`;
    desc.slot = 'label';
    const editor = document.createElement('div');
    editor.className = 'und-rte__content';
    editor.id = `${this.#id}-content`;
    editor.setAttribute('role', 'textbox');
    editor.setAttribute('aria-multiline', 'true');
    editor.setAttribute('aria-labelledby', label.id);
    editor.addEventListener('beforeinput', this.#onBeforeInput);
    editor.addEventListener('input', this.#onInput);
    editor.addEventListener('keydown', this.#onEditorKeydown);
    editor.addEventListener('paste', this.#onPaste);
    editor.addEventListener('drop', this.#onDrop);
    editor.addEventListener('focus', this.#onFocus);
    editor.addEventListener('blur', this.#onBlur);
    // Existing children are author content: keep their safe parts as the initial value.
    const initial = this.hasChildNodes() && !this.#value ? sanitizeNode(this) : undefined;
    this.replaceChildren(label, desc, editor);
    this.#labelEl = label;
    this.#descEl = desc;
    this.#editor = editor;
    if (initial) {
      editor.append(initial);
      this.#default ??= this.#serialize().html;
      this.#afterChange(false);
    } else this.#load(this.#value);
  }

  #load(value: string): void {
    const editor = this.#editor;
    if (!editor) return;
    editor.replaceChildren(sanitizeHtml(value));
    this.#afterChange(false);
  }

  #serialize(): { html: string; markdown: string } {
    if (!this.#editor) {
      const clean = sanitizeHtml(this.#value);
      return { html: toHtml(clean), markdown: toMarkdown(clean) };
    }
    const clean = sanitizeNode(this.#editor);
    if ((this.#editor.textContent ?? '').trim() === '') return { html: '', markdown: '' };
    return { html: toHtml(clean), markdown: toMarkdown(clean) };
  }

  protected override updated(changed: PropertyValues<this>): void {
    const editor = this.#editor;
    if (!editor || !this.#labelEl) return;
    const off = this.disabled || this.#fieldsetDisabled;
    editor.contentEditable = off || this.readOnly ? 'false' : 'true';
    editor.tabIndex = off ? -1 : 0;
    editor.toggleAttribute('aria-disabled', off);
    if (off) editor.setAttribute('aria-disabled', 'true');
    editor.toggleAttribute('aria-readonly', this.readOnly);
    if (this.readOnly) editor.setAttribute('aria-readonly', 'true');
    editor.toggleAttribute('aria-required', this.required);
    if (this.required) editor.setAttribute('aria-required', 'true');
    if (this.placeholder) {
      editor.setAttribute('aria-placeholder', this.placeholder);
      editor.dataset.placeholder = this.placeholder;
    } else {
      editor.removeAttribute('aria-placeholder');
      delete editor.dataset.placeholder;
    }
    this.#labelEl.textContent = this.label ?? '';
    this.#labelEl.hidden = !this.label;
    if (!this.label) editor.removeAttribute('aria-labelledby');
    else editor.setAttribute('aria-labelledby', this.#labelEl.id);
    if (this.#descEl) {
      this.#descEl.textContent = this.description ?? '';
      this.#descEl.hidden = !this.description;
      if (this.description) editor.setAttribute('aria-describedby', this.#descEl.id);
      else editor.removeAttribute('aria-describedby');
    }
    if (
      changed.has('required') ||
      changed.has('name') ||
      changed.has('markdownName') ||
      !this.hasUpdated
    ) {
      this.#syncForm();
    }
    const buttons = this.#buttons();
    buttons.forEach((b, i) => (b.tabIndex = i === this.#focusIndex ? 0 : -1));
  }

  // ------------------------------------------------------------ form

  #syncForm(): void {
    if (isServer) return;
    const { html: value, markdown } = this.#serialize();
    if (this.markdownName && this.name) {
      const data = new FormData();
      data.append(this.name, value);
      data.append(this.markdownName, markdown);
      this.internals.setFormValue(data, value);
    } else this.internals.setFormValue(value);
    if (this.required && value === '') {
      this.internals.setValidity({ valueMissing: true }, strings.required, this.#editor);
    } else this.internals.setValidity({});
  }

  formResetCallback(): void {
    this.value = this.#default ?? '';
  }

  formDisabledCallback(disabled: boolean): void {
    this.#fieldsetDisabled = disabled;
    this.requestUpdate();
  }

  formStateRestoreCallback(state: string | FormData | null): void {
    if (typeof state === 'string') this.value = state;
    else if (state && this.name) {
      const html = state.get(this.name);
      if (typeof html === 'string') this.value = html;
    }
  }

  /** Whether the editor's value satisfies its constraints. */
  checkValidity(): boolean {
    return this.internals.checkValidity();
  }

  /** Like `checkValidity()`, and shows the browser's message when invalid. */
  reportValidity(): boolean {
    return this.internals.reportValidity();
  }

  // --------------------------------------------------------- editing

  #afterChange(user: boolean): void {
    const editor = this.#editor;
    if (!editor) return;
    this.#unnest(editor);
    // Typing needs a paragraph to type into (not the bare editing host).
    if (!editor.firstElementChild && editor.textContent === '') {
      const p = document.createElement('p');
      p.appendChild(document.createElement('br'));
      editor.appendChild(p);
    }
    editor.toggleAttribute('data-empty', this.#isEmpty());
    this.#syncForm();
    if (user) {
      this.#changedSinceFocus = true;
      this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    }
  }

  /** Lifts lists, quotes and code blocks that an engine nested inside a paragraph or heading. */
  #unnest(editor: HTMLElement): void {
    const nested = editor.querySelectorAll(
      ':scope > :is(p,h2,h3):has(> :is(ul,ol,blockquote,pre,p))',
    );
    if (nested.length === 0) return;
    const range = this.#selectionRange();
    const at = range && ([range.startContainer, range.startOffset] as const);
    for (const block of nested) {
      for (const child of [...block.childNodes]) {
        const tag = child.nodeName;
        const empty =
          tag === 'BR' || (child.nodeType === 3 && (child.textContent ?? '').trim() === '');
        if (empty) child.remove();
      }
      block.replaceWith(...block.childNodes);
    }
    if (at && at[0].isConnected) {
      const r = document.createRange();
      r.setStart(
        at[0],
        Math.min(at[1], at[0].nodeType === 3 ? (at[0] as Text).length : at[0].childNodes.length),
      );
      sel(r);
    }
  }

  #isEmpty(): boolean {
    const editor = this.#editor;
    if (!editor || (editor.textContent ?? '') !== '') return false;
    return !editor.querySelector('li,blockquote,pre,h2,h3');
  }

  #selectionRange(): Range | undefined {
    const sel = document.getSelection();
    if (!sel || sel.rangeCount === 0 || !this.#editor) return undefined;
    const range = sel.getRangeAt(0);
    return this.#editor.contains(range.commonAncestorContainer) ? range : undefined;
  }

  #onSelectionChange = (): void => {
    const range = this.#selectionRange();
    if (!range) return;
    this.#range = range.cloneRange();
    const active = this.#activeTools(range);
    const same = active.size === this.#active.size && [...active].every((t) => this.#active.has(t));
    if (!same) {
      this.#active = active;
      this.requestUpdate();
    }
  };

  #activeTools(range: Range): Set<Tool> {
    const active = new Set<Tool>();
    const start =
      range.startContainer.nodeType === 1
        ? (range.startContainer as Element)
        : range.startContainer.parentElement;
    if (!start || !this.#editor) return active;
    for (const [tool, selector] of Object.entries(INLINE_TAG) as [Tool, string][]) {
      const hit = start.closest(selector);
      if (hit && this.#editor.contains(hit)) active.add(tool);
    }
    const block = this.#blockOf(start);
    const tag = block?.localName;
    if (tag === 'h2' || tag === 'h3') active.add(tag);
    const list = start.closest('ul,ol');
    if (list && this.#editor.contains(list)) active.add(list.localName as Tool);
    const quote = start.closest('blockquote');
    if (quote && this.#editor.contains(quote)) active.add('quote');
    return active;
  }

  /** The editor's direct child that contains `node`. */
  #blockOf(node: Node | null): HTMLElement | undefined {
    let n = node;
    while (n && n.parentNode !== this.#editor) n = n.parentNode;
    return (n ?? undefined) as HTMLElement | undefined;
  }

  #restore(): Range | undefined {
    const editor = this.#editor;
    if (!editor) return undefined;
    editor.focus({ preventScroll: true });
    const sel = document.getSelection();
    if (this.#range && editor.contains(this.#range.commonAncestorContainer) && sel) {
      sel.removeAllRanges();
      sel.addRange(this.#range);
    }
    return this.#selectionRange();
  }

  // execCommand is deprecated but is the only way to keep the native undo stack.
  #exec(command: string, value?: string): void {
    document.execCommand(command, false, value);
  }

  /** Runs a toolbar action. */
  #apply(tool: Tool): void {
    if (this.disabled || this.readOnly || this.#fieldsetDisabled) return;
    if (tool === 'link') {
      this.#openLink();
      return;
    }
    const range = this.#restore();
    if (!range) return;
    document.execCommand('defaultParagraphSeparator', false, 'p');
    const active = this.#activeTools(range);
    switch (tool) {
      case 'undo':
      case 'redo':
        if (this.#canUndo) this.#exec(tool);
        break;
      case 'bold':
      case 'italic':
      case 'underline':
        this.#exec(tool);
        break;
      case 'strike':
        this.#exec('strikeThrough');
        break;
      case 'code':
        this.#toggleCode(range);
        break;
      case 'h2':
      case 'h3':
      case 'quote': {
        const tag = tool === 'quote' ? 'blockquote' : tool;
        if (tool === 'quote' && active.has('quote')) this.#exec('outdent');
        this.#exec('formatBlock', active.has(tool) ? '<p>' : `<${tag}>`);
        break;
      }
      case 'ul':
        this.#exec('insertUnorderedList');
        break;
      case 'ol':
        this.#exec('insertOrderedList');
        break;
    }
    this.#afterChange(true);
    this.#onSelectionChange();
  }

  #toggleCode(range: Range): void {
    const start =
      range.startContainer.nodeType === 1
        ? (range.startContainer as Element)
        : range.startContainer.parentElement;
    const code = start?.closest('code');
    if (code && this.#editor?.contains(code)) {
      code.replaceWith(...code.childNodes);
      return;
    }
    if (range.collapsed) return;
    const el = document.createElement('code');
    el.textContent = range.toString();
    range.deleteContents();
    range.insertNode(el);
    this.#select(el);
  }

  #select(node: Node, collapseToEnd = false): void {
    const sel = document.getSelection();
    if (!sel) return;
    const r = document.createRange();
    r.selectNodeContents(node);
    if (collapseToEnd) r.collapse(false);
    sel.removeAllRanges();
    sel.addRange(r);
    this.#range = r.cloneRange();
  }

  // ----------------------------------------------------------- links

  #openLink(): void {
    const range = this.#selectionRange() ?? this.#range;
    if (range) this.#range = range.cloneRange();
    this.#linkOpen = true;
    this.#linkError = false;
    this.requestUpdate();
    void this.updateComplete.then(() => {
      const input = this.renderRoot.querySelector<HTMLInputElement>('.link-input');
      if (!input) return;
      const start = range?.startContainer;
      const a = (start?.nodeType === 1 ? (start as Element) : start?.parentElement)?.closest('a');
      input.value = a && this.#editor?.contains(a) ? (a.getAttribute('href') ?? '') : '';
      input.focus();
      input.select();
    });
  }

  #closeLink(refocus = true): void {
    this.#linkOpen = false;
    this.#linkError = false;
    this.requestUpdate();
    if (refocus) this.#restore();
  }

  #applyLink(raw: string): void {
    const href = cleanHref(raw);
    if (!href) {
      this.#linkError = true;
      this.requestUpdate();
      return;
    }
    this.#closeLink();
    const range = this.#selectionRange();
    if (!range) return;
    const existing = this.#linkAt(range);
    if (existing) existing.setAttribute('href', href);
    else if (range.collapsed) {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = raw.trim();
      range.insertNode(a);
      this.#caretAfter(a);
    } else this.#exec('createLink', href);
    this.#afterChange(true);
  }

  #removeLink(): void {
    this.#closeLink();
    const range = this.#selectionRange();
    const a = range && this.#linkAt(range);
    if (a) {
      a.replaceWith(...a.childNodes);
      this.#afterChange(true);
    }
  }

  #linkAt(range: Range): HTMLAnchorElement | undefined {
    const start = range.startContainer;
    const a = (start.nodeType === 1 ? (start as Element) : start.parentElement)?.closest('a');
    return a && this.#editor?.contains(a) ? a : undefined;
  }

  /** Puts the caret after an inline element; the next typed text goes outside it. */
  #caretAfter(node: Node): void {
    this.#placeAfter(node);
    this.#escape = node;
  }

  /** Whether the caret sits right after `node` (or at its very end), with nothing in between. */
  #atBoundary(node: Node, range: Range): boolean {
    if (!range.collapsed || !node.parentNode) return false;
    const probe = document.createRange();
    try {
      if (node.contains(range.startContainer)) {
        probe.setStart(range.startContainer, range.startOffset);
        probe.setEndAfter(node);
      } else {
        probe.setStartAfter(node);
        probe.setEnd(range.startContainer, range.startOffset);
        if (probe.collapsed && range.compareBoundaryPoints(Range.START_TO_START, probe) !== 0)
          return false;
      }
    } catch {
      return false;
    }
    return probe.toString() === '';
  }

  // ---------------------------------------------------------- events

  #onFocus = (): void => {
    this.#changedSinceFocus = false;
    document.execCommand('defaultParagraphSeparator', false, 'p');
  };

  #onBlur = (): void => {
    if (!this.#changedSinceFocus) return;
    // Focus moving into the toolbar or link form is still "in" the editor.
    queueMicrotask(() => {
      if (this.matches(':focus-within')) return;
      this.#changedSinceFocus = false;
      this.dispatchEvent(new Event('change', { bubbles: true }));
    });
  };

  #onBeforeInput = (event: InputEvent): void => {
    const escape = this.#escape;
    this.#escape = undefined;
    const range = this.#selectionRange();
    if (escape && event.inputType === 'insertText' && event.data && range) {
      if (this.#atBoundary(escape, range)) {
        // Engines put the caret back inside the element; type after it instead.
        event.preventDefault();
        const text = document.createTextNode(event.data);
        (escape as ChildNode).after(text);
        const r = document.createRange();
        r.setStart(text, text.length);
        sel(r);
        this.#afterChange(true);
        return;
      }
    }
    // Rich content from outside comes only through paste and drop (sanitized
    // there); other ways in (drag of HTML, autocomplete with markup) are
    // limited to plain text.
    if (event.inputType === 'insertFromDrop' || event.inputType === 'insertReplacementText') {
      const text = event.dataTransfer?.getData('text/plain');
      if (text != null && event.dataTransfer?.types.includes('text/html')) {
        event.preventDefault();
        this.#insert(textToFragment(text));
      }
    }
  };

  #onInput = (event: Event): void => {
    const e = event as InputEvent;
    if (!this.#canUndo) {
      this.#canUndo = true;
      this.requestUpdate();
    }
    if (e.inputType === 'insertText' && e.data) {
      if (e.data === ' ') {
        if (this.#blockShortcut()) return;
        this.#autolink(1);
      } else if (/[*_`~]$/.test(e.data)) this.#inlineShortcut();
    }
    this.#afterChange(true);
  };

  #onEditorKeydown = (event: KeyboardEvent): void => {
    const mod = event.ctrlKey || event.metaKey;
    if (event.key === 'Enter' && !mod) this.#autolink(0);
    if (!mod || event.altKey) return;
    const key = event.key.toLowerCase();
    const tool: Tool | undefined = event.shiftKey
      ? key === 'x'
        ? 'strike'
        : undefined
      : ({ b: 'bold', i: 'italic', u: 'underline', e: 'code', k: 'link' } as Record<string, Tool>)[
          key
        ];
    if (!tool) return;
    event.preventDefault();
    this.#apply(tool);
  };

  #onPaste = (event: ClipboardEvent): void => {
    const data = event.clipboardData;
    if (!data) return;
    event.preventDefault();
    const markup = data.getData('text/html');
    this.#insert(markup ? sanitizeHtml(markup) : textToFragment(data.getData('text/plain')));
  };

  #onDrop = (event: DragEvent): void => {
    const data = event.dataTransfer;
    if (!data || (!data.types.includes('text/html') && !data.types.includes('text/plain'))) return;
    event.preventDefault();
    // Move the caret to the drop point first, where the engine supports it.
    const doc = document as Document & {
      caretRangeFromPoint?: (x: number, y: number) => Range | null;
    };
    const at = doc.caretRangeFromPoint?.(event.clientX, event.clientY);
    if (at && this.#editor?.contains(at.startContainer)) {
      const sel = document.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(at);
    }
    const markup = data.getData('text/html');
    this.#insert(markup ? sanitizeHtml(markup) : textToFragment(data.getData('text/plain')));
  };

  /** Inserts clean content at the caret, splitting the current block when the content has blocks. */
  #insert(fragment: DocumentFragment): void {
    if (this.disabled || this.readOnly) return;
    const range = this.#selectionRange() ?? this.#restore();
    const editor = this.#editor;
    if (!range || !editor) return;
    range.deleteContents();
    const nodes = [...fragment.childNodes];
    const last = nodes.at(-1);
    if (!last) return;
    const single = nodes.length === 1 && nodes[0]?.nodeName === 'P';
    const block = this.#blockOf(range.startContainer);
    if (single || !block || block.localName === 'pre') {
      const inline = document.createDocumentFragment();
      const first = nodes[0];
      const lastInline = single && first ? first.lastChild : last;
      if (single && first) inline.append(...first.childNodes);
      else inline.append(...nodes);
      range.insertNode(inline);
      if (lastInline) this.#placeAfter(lastInline);
    } else {
      // Split the block at the caret and put the new blocks in between.
      const tail = document.createRange();
      tail.setStart(range.startContainer, range.startOffset);
      tail.setEndAfter(block.lastChild ?? block);
      const rest = tail.extractContents();
      const after = document.createElement(block.localName);
      after.append(rest);
      block.after(...nodes);
      if ((after.textContent ?? '') !== '') last.parentNode?.insertBefore(after, last.nextSibling);
      if ((block.textContent ?? '') === '' && !block.querySelector('li')) block.remove();
      this.#select(last, true);
    }
    this.#afterChange(true);
  }

  #placeAfter(node: Node): void {
    const sel = document.getSelection();
    if (!sel || !node.parentNode) return;
    const r = document.createRange();
    r.setStartAfter(node);
    r.collapse(true);
    sel.removeAllRanges();
    sel.addRange(r);
  }

  /** `## `, `- `, `1. `, `> ` and ``` at the start of a paragraph. */
  #blockShortcut(): boolean {
    const range = this.#selectionRange();
    if (!range?.collapsed) return false;
    const node = range.startContainer;
    const block = this.#blockOf(node);
    if (node.nodeType !== 3 || !block || block.localName !== 'p') return false;
    if (block.firstChild !== node) return false;
    const typed = (node as Text).data.slice(0, range.startOffset);
    const match = /^(\S+)\s$/.exec(typed);
    const marker = match?.[1];
    const found = marker ? BLOCK_SHORTCUTS.find(([re]) => re.test(marker)) : undefined;
    if (!found) return false;
    const r = document.createRange();
    r.setStart(node, 0);
    r.setEnd(node, range.startOffset);
    const sel = document.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(r);
    this.#exec('delete');
    const tool = found[1];
    if (tool === 'pre') this.#exec('formatBlock', '<pre>');
    else if (tool === 'ul') this.#exec('insertUnorderedList');
    else if (tool === 'ol') this.#exec('insertOrderedList');
    else this.#exec('formatBlock', `<${tool === 'quote' ? 'blockquote' : tool}>`);
    this.#afterChange(true);
    return true;
  }

  /** `**bold**`, `_italic_`, `~~strike~~` and `` `code` `` when the closing mark is typed. */
  #inlineShortcut(): void {
    const range = this.#selectionRange();
    const node = range?.startContainer;
    if (!range?.collapsed || node?.nodeType !== 3) return;
    const parent = node.parentElement;
    if (parent?.closest('code,pre')) return;
    const before = (node as Text).data.slice(0, range.startOffset);
    for (const [re, tag] of INLINE_SHORTCUTS) {
      const match = re.exec(before);
      const inner = match?.[1];
      if (!match || !inner) continue;
      const full = match[0];
      // Leading context characters of the pattern stay as text.
      const markLen = (full.length - inner.length) / 2;
      const lead = full.length - inner.length - markLen * 2;
      const start = range.startOffset - full.length + Math.max(0, lead);
      const r = document.createRange();
      r.setStart(node, start);
      r.setEnd(node, range.startOffset);
      r.deleteContents();
      const el = document.createElement(tag);
      el.textContent = inner;
      r.insertNode(el);
      this.#caretAfter(el);
      return;
    }
  }

  /** Links a URL just typed before the caret (`offset` skips the space that triggered it). */
  #autolink(offset: number): void {
    const range = this.#selectionRange();
    const node = range?.startContainer;
    if (!range?.collapsed || node?.nodeType !== 3) return;
    if (node.parentElement?.closest('a,code,pre')) return;
    const end = range.startOffset - offset;
    if (end < 0) return;
    const before = (node as Text).data.slice(0, end);
    const match = URL_AT_END.exec(before);
    if (!match) return;
    const url = match[0].replace(/[.,;:!?)\]'"]+$/, '');
    const href = cleanHref(url);
    if (!href || url.length < 5) return;
    const caret = range.startOffset;
    const r = document.createRange();
    r.setStart(node, match.index);
    r.setEnd(node, match.index + url.length);
    const a = document.createElement('a');
    a.href = href;
    r.surroundContents(a);
    // Put the caret back where it was, after the link.
    const rest = a.nextSibling;
    const sel = document.getSelection();
    if (rest && rest.nodeType === 3 && sel) {
      const c = document.createRange();
      c.setStart(rest, Math.min(caret - match.index - url.length, (rest as Text).length));
      c.collapse(true);
      sel.removeAllRanges();
      sel.addRange(c);
    } else this.#placeAfter(a);
  }

  // --------------------------------------------------------- toolbar

  #buttons(): HTMLButtonElement[] {
    return [...this.renderRoot.querySelectorAll<HTMLButtonElement>('.tool')];
  }

  #onToolbarKeydown = (event: KeyboardEvent): void => {
    const buttons = this.#buttons();
    const index = buttons.indexOf(event.composedPath()[0] as HTMLButtonElement);
    if (index === -1) return;
    const rtl = this.#locale.isRtl;
    let next = -1;
    if (event.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) next = (index + 1) % buttons.length;
    else if (event.key === (rtl ? 'ArrowRight' : 'ArrowLeft'))
      next = (index - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = buttons.length - 1;
    else if (event.key === 'Escape') {
      event.preventDefault();
      this.#restore();
      return;
    }
    if (next === -1) return;
    event.preventDefault();
    this.#focusIndex = next;
    buttons.forEach((b, i) => (b.tabIndex = i === next ? 0 : -1));
    buttons[next]?.focus();
  };

  #onLinkKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.#closeLink();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.#applyLink((event.target as HTMLInputElement).value);
    }
  };

  #onBlockChange = (event: Event): void => {
    const value = (event.target as HTMLSelectElement).value as 'p' | Tool;
    const range = this.#restore();
    if (!range) return;
    document.execCommand('defaultParagraphSeparator', false, 'p');
    const active = this.#activeTools(range);
    // Leave a list or quote first, so the new block type replaces it.
    if (active.has('ul') && value !== 'ul') this.#exec('insertUnorderedList');
    else if (active.has('ol') && value !== 'ol') this.#exec('insertOrderedList');
    if (active.has('quote') && value !== 'quote') this.#exec('outdent');
    if (value === 'ul' && !active.has('ul')) this.#exec('insertUnorderedList');
    else if (value === 'ol' && !active.has('ol')) this.#exec('insertOrderedList');
    else if (value !== 'ul' && value !== 'ol')
      this.#exec('formatBlock', `<${value === 'quote' ? 'blockquote' : value}>`);
    this.#afterChange(true);
    this.#onSelectionChange();
  };

  #renderBlock(index: number): TemplateResult {
    const current =
      BLOCKS.find(([value]) => value !== 'p' && this.#active.has(value as Tool))?.[0] ?? 'p';
    const off = this.disabled || this.readOnly || this.#fieldsetDisabled;
    return html`<span class="block-wrap">
      <svg class="pilcrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        ${svg`<path d=${PILCROW}></path>`}
      </svg>
      <select
        class="tool block"
        part="block-select"
        aria-label=${strings.blockType}
        ?disabled=${off}
        @focus=${() => (this.#focusIndex = index)}
        @change=${this.#onBlockChange}
      >
        ${BLOCKS.map(
          ([value, key]) =>
            html`<option value=${value} ?selected=${value === current}>${strings[key]}</option>`,
        )}
      </select>
      <svg class="caret" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        ${svg`<path d=${CARET}></path>`}
      </svg>
    </span>`;
  }

  #renderTool(tool: Tool, index: number): TemplateResult {
    const name = strings[LABEL[tool]];
    const pressed = tool === 'link' ? this.#linkOpen : this.#active.has(tool);
    const off = this.disabled || this.readOnly || this.#fieldsetDisabled;
    return html`<button
      type="button"
      class="tool"
      part="button"
      data-tool=${tool}
      aria-label=${name}
      aria-pressed=${tool === 'link' || tool === 'undo' || tool === 'redo' ? nothing : String(pressed)}
      aria-disabled=${(tool === 'undo' || tool === 'redo') && !this.#canUndo ? 'true' : nothing}
      aria-expanded=${tool === 'link' ? String(this.#linkOpen) : nothing}
      aria-keyshortcuts=${SHORTCUT[tool] ?? nothing}
      title=${name}
      ?disabled=${off}
      ?data-on=${pressed}
      @mousedown=${(e: MouseEvent) => e.preventDefault()}
      @click=${() => {
        this.#focusIndex = index;
        this.#apply(tool);
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        ${svg`<path d=${ICONS[tool]}></path>`}
      </svg>
    </button>`;
  }

  #renderLinkForm(): TemplateResult | typeof nothing {
    if (!this.#linkOpen) return nothing;
    const errId = `${this.#id}-link-error`;
    return html`<div class="link-form" part="link-form" role="group" aria-label=${strings.link}>
      <input
        class="link-input"
        type="url"
        inputmode="url"
        autocomplete="url"
        spellcheck="false"
        placeholder="https://"
        aria-label=${strings.linkUrl}
        aria-invalid=${this.#linkError ? 'true' : 'false'}
        aria-describedby=${this.#linkError ? errId : nothing}
        @keydown=${this.#onLinkKeydown}
      />
      <button
        type="button"
        class="text-button primary"
        @click=${() =>
          this.#applyLink(
            this.renderRoot.querySelector<HTMLInputElement>('.link-input')?.value ?? '',
          )}
      >
        ${strings.apply}
      </button>
      <button type="button" class="text-button" @click=${() => this.#removeLink()}>
        ${strings.removeLink}
      </button>
      <button type="button" class="text-button" @click=${() => this.#closeLink()}>
        ${strings.cancel}
      </button>
      ${
        this.#linkError
          ? html`<p id=${errId} class="link-error" role="alert">${strings.invalidUrl}</p>`
          : nothing
      }
    </div>`;
  }

  protected override render(): TemplateResult {
    let index = 0;
    return html`<div class="head" ?hidden=${!this.label && !this.description}>
        <slot name="label"></slot>
      </div>
      <div class="frame">
        ${
          this.noToolbar
            ? nothing
            : html`<div
                class="toolbar"
                part="toolbar"
                role="toolbar"
                aria-label=${strings.toolbar}
                @keydown=${this.#onToolbarKeydown}
              >
                ${GROUPS.map(
                  (group, g) =>
                    html`${g > 0 ? html`<span class="sep" aria-hidden="true"></span>` : nothing}
                    ${group.map((tool) =>
                      tool === 'block'
                        ? this.#renderBlock(index++)
                        : this.#renderTool(tool, index++),
                    )}`,
                )}
              </div>`
        }
        ${this.#renderLinkForm()}
        <slot></slot>
      </div>`;
  }
}

function sel(range: Range): void {
  const selection = document.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

/** Adopts the light-DOM content styles once per tree (document or shadow root). */
function adoptContentStyles(host: Element): void {
  const root = host.getRootNode();
  const sheet = contentStyles.styleSheet;
  if (!sheet || !(root instanceof Document || root instanceof ShadowRoot)) return;
  if (root.adoptedStyleSheets.includes(sheet)) return;
  try {
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  } catch {
    // A sheet from another document (iframes) cannot be adopted here.
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-rich-text-editor': UndRichTextEditor;
  }
}
