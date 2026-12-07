import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { announce } from '../../controllers/live-announcer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController } from '../../controllers/positioner.js';
import { containsComposed, isServer } from '../../utils/ssr-safe.js';
import {
  hostLabels,
  indexFromEvent,
  labelsText,
  optionId,
  readOptions,
  renderOptions,
  valueMissingMessage,
  type ListboxOption,
} from '../listbox/listbox.js';
import { getFieldStrings } from '../form-field/field-helpers.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import {
  createHostParts,
  idrefTargets,
  syncHostParts,
  watchTargets,
  type HostFieldParts,
} from '../shared/field-parts.js';
import type { TokenRemoveDetail } from '../token/token.js';
import { tokenizerStyles } from './tokenizer.styles.js';

export type { ListboxOption as TokenizerOption } from '../listbox/listbox.js';
export type TokenizerSize = 'sm' | 'md' | 'lg';

export interface TokenizerChangeDetail {
  /** What happened. */
  action: 'add' | 'remove';
  /** The values added or removed. */
  values: string[];
}

/**
 * A tag input: type text and press Enter or a separator (comma by default)
 * to turn it into a token; Backspace in the empty input removes the last
 * token; each token has a "Remove {label}" button. Suggestions come from
 * `<option>` children or the `options` property and show in the same ARIA
 * 1.2 listbox as `und-combobox`. The value is a list: the form receives one
 * entry per token under `name`.
 *
 * Additions and removals are announced in a polite live region. IME
 * composition never adds tokens mid-composition; pasted text is split at the
 * separators and at line breaks.
 *
 * @summary A tag input with removable tokens and optional suggestions.
 * @tag und-tokenizer
 *
 * @slot - `<option>` and `<optgroup>` suggestions, or a `<datalist>` with them.
 * @slot label - The visible label (created from the `label` property).
 * @slot description - The description (created from the `description` property).
 * @slot error - The error message (created from the `error` property).
 *
 * @csspart base - The field box around tokens and input.
 * @csspart tokens - The list of tokens.
 * @csspart token - Each `und-token`.
 * @csspart input - The text input.
 * @csspart popup - The suggestions popup.
 * @csspart listbox - The suggestions listbox.
 * @csspart option - Each suggestion.
 * @csspart group - A suggestion group.
 * @csspart group-label - The label of a suggestion group.
 *
 * @cssprop [--und-input-height] - Minimum block size (md).
 * @cssprop [--und-input-padding-inline] - Inline padding (md).
 * @cssprop [--und-input-font-size] - Font size (md).
 * @cssprop [--und-input-min-inline-size] - Minimum inline size.
 * @cssprop [--und-input-border-color] - Border color.
 * @cssprop [--und-input-bg] - Background color.
 * @cssprop [--und-input-radius] - Corner radius.
 * @cssprop [--und-listbox-max-height] - Maximum block size of the popup.
 * @cssprop [--und-focus-ring-color] - Focus ring color.
 *
 * @fires input - Tokens were added or removed by the user.
 * @fires {CustomEvent<TokenizerChangeDetail>} und-change - Tokens were added or removed; the detail says which. (`change` fires as well.)
 * @fires change - Tokens were added or removed by the user.
 * @fires {CustomEvent<{ open: boolean }>} und-open-change - The suggestions opened or closed.
 *
 * @cssstate open - The suggestions are open.
 */
export class UndTokenizer extends UndElement {
  static override tagName = 'und-tokenizer';
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override referenceTarget = 'input';
  static override styles = tokenizerStyles;

  static override properties = {
    value: { attribute: false },
    options: { attribute: false },
    label: {},
    description: {},
    error: {},
    placeholder: {},
    name: { reflect: true },
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
    max: { type: Number },
    allowCustom: { type: Boolean, attribute: 'allow-custom' },
    allowDuplicates: { type: Boolean, attribute: 'allow-duplicates' },
    addOnBlur: { type: Boolean, attribute: 'add-on-blur' },
    separators: {},
    removeLabel: { attribute: 'remove-label' },
    addedMessage: { attribute: 'added-message' },
    removedMessage: { attribute: 'removed-message' },
    maxMessage: { attribute: 'max-message' },
    inputValue: { attribute: false },
  };

  /**
   * The token values. Set it to replace the tokens; the form gets one entry
   * per value. Until it is set, `<option selected>` children are the first tokens.
   */
  declare value: string[];

  /** Suggestions as data. When set, light-DOM options are ignored. */
  declare options: ListboxOption[] | undefined;

  /**
   * Visible label text, shown above the field and used as its accessible name.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the label, announced as the input's description.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message. Marks the input invalid and shows the message with a
   * visually hidden "Error:" prefix.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Placeholder text of the input (hidden once there are tokens).
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Form field name; each token is submitted as its own entry.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Size of the control.
   * @attr size
   */
  declare size: TokenizerSize;

  /**
   * Disables the control.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Requires at least one token.
   * @attr required
   */
  declare required: boolean;

  /**
   * Whether the suggestions are open.
   * @attr open
   */
  declare open: boolean;

  /**
   * Maximum number of tokens (0 means no limit).
   * @attr max
   */
  declare max: number;

  /**
   * Accept free text as a token. When off, only listed options can be added.
   * @attr allow-custom
   */
  declare allowCustom: boolean;

  /**
   * Allow the same value twice.
   * @attr allow-duplicates
   */
  declare allowDuplicates: boolean;

  /**
   * Turn pending text into a token when focus leaves the control.
   * @attr add-on-blur
   */
  declare addOnBlur: boolean;

  /**
   * Characters that end a token while typing or pasting (Enter always does).
   * @attr separators
   */
  declare separators: string;

  /**
   * Accessible name of each remove button; `{label}` is replaced by the token text.
   * @attr remove-label
   */
  declare removeLabel: string;

  /**
   * Announcement after adding; `{label}` is replaced.
   * @attr added-message
   */
  declare addedMessage: string;

  /**
   * Announcement after removing; `{label}` is replaced.
   * @attr removed-message
   */
  declare removedMessage: string;

  /**
   * Announcement when the limit is reached; `{max}` is replaced.
   * @attr max-message
   */
  declare maxMessage: string;

  /** The text currently in the input. */
  declare inputValue: string;

  #active = -1;
  #lightOptions: ListboxOption[] = [];
  #appliedSelected = false;
  #composing = false;
  #formDisabled = false;
  #labelText = '';
  #describedText = '';
  #nativeError = '';
  #initial: string[] = [];
  #parts: HostFieldParts | undefined;
  #observer: MutationObserver | undefined;
  #refObserver: MutationObserver | undefined;

  readonly #locale = new LocaleDirController(this);

  readonly #layer = new DismissableLayerController(this, {
    onDismiss: () => {
      this.open = false;
    },
  });

  readonly #positioner = new PositionerController(this, {
    getAnchor: () => this.renderRoot.querySelector('.field'),
    getFloating: () => this.renderRoot.querySelector<HTMLElement>('#popup'),
    placement: 'bottom-start',
    offset: 4,
    getDirection: () => this.#locale.dir,
  });

  constructor() {
    super();
    this.value = [];
    this.inputValue = '';
    this.size = 'md';
    this.disabled = false;
    this.required = false;
    this.open = false;
    this.max = 0;
    this.allowCustom = true;
    this.allowDuplicates = false;
    this.addOnBlur = true;
    this.separators = ',';
    this.removeLabel = 'Remove {label}';
    this.addedMessage = 'Added {label}';
    this.removedMessage = 'Removed {label}';
    this.maxMessage = 'Maximum of {max} reached';
  }

  /** Position of the highlighted suggestion, or -1. */
  protected get active(): number {
    return this.#active;
  }

  protected set active(value: number) {
    const old = this.#active;
    if (old === value) return;
    this.#active = value;
    this.requestUpdate('active', old);
  }

  /** The owning form, if any. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** Checks validity without reporting it. */
  checkValidity(): boolean {
    return this.internals.checkValidity();
  }

  /** Checks validity and shows the browser's message when invalid. */
  reportValidity(): boolean {
    return this.internals.reportValidity();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.#observer ??= new MutationObserver(() => this.#readLight());
    this.#observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['value', 'label', 'disabled', 'aria-label', 'aria-labelledby'],
      characterData: true,
    });
    this.#refObserver ??= new MutationObserver(() => this.#readLight());
    this.addEventListener('invalid', this.#onInvalid);
    adoptLightStyles(this, fieldStyles);
    this.#readLight();
    queueMicrotask(() => this.#readLight());
  }

  protected override firstUpdated(): void {
    this.#initial = [...this.value];
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#refObserver?.disconnect();
    this.removeEventListener('invalid', this.#onInvalid);
  }

  /** @internal */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.requestUpdate();
  }

  /** @internal */
  formResetCallback(): void {
    this.value = [...this.#initial];
    this.inputValue = '';
    this.open = false;
  }

  /** @internal */
  formStateRestoreCallback(state: string | File | FormData | null): void {
    if (state instanceof FormData && this.name) {
      this.value = state.getAll(this.name).filter((v): v is string => typeof v === 'string');
    }
  }

  get #isDisabled(): boolean {
    return this.disabled || this.#formDisabled;
  }

  get #all(): ListboxOption[] {
    return this.options ?? this.#lightOptions;
  }

  #input(): HTMLInputElement | null {
    return this.renderRoot.querySelector<HTMLInputElement>('#input');
  }

  #readLight(): void {
    if (isServer) return;
    this.#lightOptions = readOptions(
      this.querySelectorAll<HTMLOptionElement>(
        ':scope > option, :scope > optgroup > option, :scope > datalist > option, :scope > datalist > optgroup > option',
      ),
    );
    if (!this.#appliedSelected && this.#lightOptions.length > 0) {
      this.#appliedSelected = true;
      const selected = [
        ...this.querySelectorAll<HTMLOptionElement>(
          ':scope > option[selected], :scope > optgroup > option[selected], :scope > datalist > option[selected]',
        ),
      ].map((option) => option.value);
      if (selected.length > 0 && this.value.length === 0) this.value = selected;
    }
    const labelledBy = idrefTargets(this, this.getAttribute('aria-labelledby'));
    this.#labelText =
      labelsText(labelledBy, this) ||
      this.label ||
      labelsText(hostLabels(this), this) ||
      this.getAttribute('aria-label') ||
      '';
    this.#describedText = [this.description, this.#shownError].filter(Boolean).join(' ');
    if (this.#refObserver)
      watchTargets(this.#refObserver, this, [...labelledBy, ...hostLabels(this)]);
    this.requestUpdate();
  }

  get #shownError(): string {
    const error = this.error || (this.label || this.description ? this.#nativeError : '');
    return error ? `${getFieldStrings().errorPrefix} ${error}` : '';
  }

  get #invalid(): boolean {
    return Boolean(this.error || this.#nativeError || this.getAttribute('aria-invalid') === 'true');
  }

  #onInvalid = (): void => {
    if (this.error) return;
    this.#nativeError = this.internals.validationMessage;
    this.#readLight();
  };

  #labelFor(value: string): string {
    return this.#all.find((option) => option.value === value)?.label ?? value;
  }

  /** Suggestions: options not yet used, filtered by the typed text. */
  #visible(): ListboxOption[] {
    const needle = this.inputValue.trim().toLocaleLowerCase(this.#locale.lang || undefined);
    return this.#all.filter(
      (option) =>
        (this.allowDuplicates || !this.value.includes(option.value)) &&
        (!needle ||
          option.label.toLocaleLowerCase(this.#locale.lang || undefined).includes(needle)),
    );
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('label')) this.#labelText = this.label || this.#labelText;
    if (this.#nativeError && this.value.length > 0) this.#nativeError = '';
    if (changed.has('description') || changed.has('error')) this.#readLight();
    if (changed.has('open')) {
      if (this.open && (this.#isDisabled || this.#all.length === 0)) this.open = false;
      if (!this.open) this.active = -1;
    }
  }

  protected override updated(changed: PropertyValues): void {
    this.setCustomState('open', this.open);
    if (!isServer) {
      const name = this.name;
      if (name && this.value.length > 0) {
        const data = new FormData();
        for (const entry of this.value) data.append(name, entry);
        this.internals.setFormValue(data);
      } else {
        this.internals.setFormValue(null);
      }
      if (this.error) {
        this.internals.setValidity({ customError: true }, this.error, this.#input() ?? undefined);
      } else if (this.required && this.value.length === 0) {
        this.internals.setValidity(
          { valueMissing: true },
          valueMissingMessage('input'),
          this.#input() ?? undefined,
        );
      } else {
        this.internals.setValidity({});
      }
    }
    this.#syncParts();
    if (changed.has('open')) {
      const popup = this.renderRoot.querySelector<HTMLElement>('#popup');
      const field = this.renderRoot.querySelector<HTMLElement>('.field');
      if (this.open && popup && field) {
        popup.style.minInlineSize = `${field.offsetWidth}px`;
        if (!popup.matches(':popover-open')) popup.showPopover();
        void this.#positioner.start();
        this.#layer.activate();
      } else {
        this.#layer.deactivate();
        this.#positioner.stop();
        if (popup?.matches(':popover-open')) popup.hidePopover();
      }
      if (changed.get('open') !== undefined) {
        this.emit<{ open: boolean }>('und-open-change', { open: this.open });
      }
    }
    if (this.open && changed.has('active') && this.active >= 0) {
      this.renderRoot
        .querySelector(`#${optionId(this.active)}`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }
  }

  #syncParts(): void {
    if (!this.#parts && (this.label || this.description || this.error || this.#nativeError)) {
      this.#parts = createHostParts(this);
    }
    if (!this.#parts) return;
    this.id ||= createId('und-tokenizer');
    const error = this.error || this.#nativeError;
    syncHostParts(this.#parts, {
      label: this.label,
      description: this.description,
      error: this.label || this.description || this.error ? error : '',
      marker: this.required ? 'required' : undefined,
      forId: this.id,
    });
  }

  /** Splits `text` at the separators and line breaks, dropping empty parts. */
  #split(text: string): string[] {
    const chars = new Set([...this.separators, '\n', '\r']);
    const parts: string[] = [];
    let current = '';
    for (const char of text) {
      if (chars.has(char)) {
        parts.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    parts.push(current);
    return parts.map((part) => part.trim()).filter(Boolean);
  }

  /** Resolves typed text to an option value, or the text itself when custom values are allowed. */
  #resolve(text: string): string | undefined {
    const locale = this.#locale.lang || undefined;
    const lower = text.toLocaleLowerCase(locale);
    const match = this.#all.find(
      (option) =>
        !option.disabled &&
        (option.label.toLocaleLowerCase(locale) === lower || option.value === text),
    );
    if (match) return match.value;
    return this.allowCustom ? text : undefined;
  }

  /** Adds tokens as the user, firing `input` and `change`. */
  #add(values: string[]): boolean {
    const added: string[] = [];
    let full = false;
    for (const value of values) {
      if (this.max > 0 && this.value.length + added.length >= this.max) {
        full = true;
        break;
      }
      if (!this.allowDuplicates && (this.value.includes(value) || added.includes(value))) continue;
      added.push(value);
    }
    if (full) void announce(this.maxMessage.replace('{max}', String(this.max)));
    if (added.length === 0) return false;
    this.value = [...this.value, ...added];
    this.#changed('add', added);
    void announce(
      added.map((v) => this.addedMessage.replace('{label}', this.#labelFor(v))).join(', '),
    );
    return true;
  }

  #removeAt(index: number): void {
    const removed = this.value[index];
    if (removed === undefined) return;
    this.value = this.value.filter((_v, i) => i !== index);
    this.#changed('remove', [removed]);
    void announce(this.removedMessage.replace('{label}', this.#labelFor(removed)));
  }

  #changed(action: 'add' | 'remove', values: string[]): void {
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
    this.emit<TokenizerChangeDetail>('und-change', { action, values });
  }

  /** Turns the pending text into tokens. Returns whether anything was added. */
  #commitText(): boolean {
    const parts = this.#split(this.inputValue);
    const values = parts.flatMap((part) => this.#resolve(part) ?? []);
    const added = this.#add(values);
    // Unresolvable text (custom values off) stays so the user can fix it.
    if (values.length === parts.length) {
      this.inputValue = '';
      this.active = -1;
    }
    return added;
  }

  #onInput = (event: InputEvent): void => {
    const text = (event.target as HTMLInputElement).value;
    this.inputValue = text;
    if (event.isComposing || this.#composing) return;
    this.#afterInput();
  };

  /** Handles separators typed without a keydown (on-screen keyboards) and opens the list. */
  #afterInput(): void {
    const text = this.inputValue;
    if ([...this.separators].some((char) => text.includes(char))) {
      const parts = this.#split(text);
      const endsWithSeparator = this.separators.includes(text.at(-1) ?? '');
      const pending = endsWithSeparator ? '' : (parts.pop() ?? '');
      this.#add(parts.flatMap((part) => this.#resolve(part) ?? []));
      this.inputValue = pending;
    }
    this.active = -1;
    if (!this.#isDisabled && this.#all.length > 0) this.open = true;
  }

  #onCompositionStart = (): void => {
    this.#composing = true;
  };

  #onCompositionEnd = (event: CompositionEvent): void => {
    this.#composing = false;
    this.inputValue = (event.target as HTMLInputElement).value;
    this.#afterInput();
  };

  #onPaste = (event: ClipboardEvent): void => {
    const text = event.clipboardData?.getData('text') ?? '';
    const multiple = /[\n\r]/.test(text) || [...this.separators].some((c) => text.includes(c));
    if (!text || !multiple) return;
    event.preventDefault();
    const input = event.target as HTMLInputElement;
    const joined = `${input.value.slice(0, input.selectionStart ?? 0)}${text}${input.value.slice(input.selectionEnd ?? 0)}`;
    const parts = this.#split(joined);
    this.#add(parts.flatMap((part) => this.#resolve(part) ?? []));
    this.inputValue = '';
  };

  #step(visible: ListboxOption[], from: number, step: 1 | -1): number {
    const count = visible.length;
    for (let i = 1; i <= count; i += 1) {
      const index = (((from + step * i) % count) + count) % count;
      if (!visible[index]?.disabled) return index;
    }
    return -1;
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing || event.keyCode === 229 || this.#isDisabled) return;
    const visible = this.#visible();
    switch (event.key) {
      case 'ArrowDown':
        if (this.#all.length === 0) return;
        event.preventDefault();
        if (!this.open) this.open = true;
        else this.active = this.#step(visible, this.active, 1);
        return;
      case 'ArrowUp':
        if (this.#all.length === 0) return;
        event.preventDefault();
        if (!this.open) this.open = true;
        else this.active = this.#step(visible, this.active < 0 ? 0 : this.active, -1);
        return;
      case 'Enter':
        if (this.open && this.active >= 0 && visible[this.active]) {
          event.preventDefault();
          this.#pick(visible[this.active]);
        } else if (this.inputValue.trim()) {
          event.preventDefault();
          this.#commitText();
        } else if (!event.defaultPrevented) {
          this.internals.form?.requestSubmit();
        }
        return;
      case 'Backspace':
        if (!this.inputValue && this.value.length > 0) {
          event.preventDefault();
          this.#removeAt(this.value.length - 1);
        }
        return;
      case 'Home':
      case 'End':
      case 'ArrowLeft':
      case 'ArrowRight':
        this.active = -1;
        return;
      default:
        if (
          this.separators.includes(event.key) &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          event.preventDefault();
          if (this.inputValue.trim()) this.#commitText();
        }
    }
  };

  #pick(option: ListboxOption | undefined): void {
    if (!option || option.disabled) return;
    this.#add([option.value]);
    this.inputValue = '';
    this.active = -1;
    // Stays open for the next pick; the list shrinks as options are used.
  }

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (next instanceof Node && containsComposed(this, next)) return;
    this.open = false;
    if (this.addOnBlur && this.inputValue.trim()) this.#commitText();
  };

  #onFieldClick = (event: MouseEvent): void => {
    if (this.#isDisabled) return;
    const target = event.target;
    if (target instanceof Element && target.closest('und-token')) return;
    this.#input()?.focus();
  };

  #onTokenRemove = (event: CustomEvent<TokenRemoveDetail>): void => {
    event.stopPropagation();
    const token = event.target as HTMLElement;
    const index = Number(token.dataset['index']);
    this.#removeAt(index);
    this.#input()?.focus();
  };

  #onPopupMouseDown = (event: MouseEvent): void => {
    event.preventDefault();
  };

  #onPopupPointerMove = (event: PointerEvent): void => {
    const index = indexFromEvent(event);
    if (index !== -1 && !this.#visible()[index]?.disabled) this.active = index;
  };

  #onPopupClick = (event: MouseEvent): void => {
    const index = indexFromEvent(event);
    if (index === -1) return;
    this.#pick(this.#visible()[index]);
    this.#input()?.focus();
  };

  protected override render(): TemplateResult {
    const disabled = this.#isDisabled;
    const visible = this.#visible();
    const name = this.#labelText || nothing;
    const hasOptions = this.#all.length > 0;
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div part="base" class="field" ?data-disabled=${disabled} @click=${this.#onFieldClick}>
        ${
          this.value.length > 0
            ? html`<ul
                part="tokens"
                class="tokens"
                role="list"
                aria-label=${this.#labelText || nothing}
              >
                ${this.value.map(
                  (value, index) =>
                    html`<li>
                      <und-token
                        part="token"
                        data-index=${index}
                        .value=${value}
                        remove-label=${this.removeLabel}
                        removable
                        ?disabled=${disabled}
                        @und-remove=${this.#onTokenRemove}
                        >${this.#labelFor(value)}</und-token
                      >
                    </li>`,
                )}
              </ul>`
            : nothing
        }
        <input
          id="input"
          part="input"
          class="input"
          type="text"
          role=${hasOptions ? 'combobox' : nothing}
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          aria-autocomplete=${hasOptions ? 'list' : nothing}
          aria-expanded=${hasOptions ? (this.open ? 'true' : 'false') : nothing}
          aria-controls=${hasOptions ? 'listbox' : nothing}
          aria-activedescendant=${this.open && this.active >= 0 ? optionId(this.active) : nothing}
          aria-label=${name}
          aria-describedby=${this.#describedText ? 'description' : nothing}
          aria-invalid=${this.#invalid ? 'true' : nothing}
          placeholder=${this.value.length === 0 ? this.placeholder || nothing : nothing}
          ?disabled=${disabled}
          ?required=${this.required && this.value.length === 0}
          .value=${this.inputValue}
          @input=${this.#onInput}
          @compositionstart=${this.#onCompositionStart}
          @compositionend=${this.#onCompositionEnd}
          @keydown=${this.#onKeydown}
          @paste=${this.#onPaste}
          @focusout=${this.#onFocusOut}
        />
      </div>
      <span id="description" hidden>${this.#describedText}</span>
      <div
        id="popup"
        part="popup"
        class="popup"
        popover="manual"
        @mousedown=${this.#onPopupMouseDown}
        @pointermove=${this.#onPopupPointerMove}
        @click=${this.#onPopupClick}
      >
        <div
          id="listbox"
          part="listbox"
          role="listbox"
          aria-label=${name}
          ?hidden=${visible.length === 0}
        >
          ${renderOptions(visible, { active: this.active, isSelected: () => false })}
        </div>
      </div>
      <slot name="error"></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-tokenizer': UndTokenizer;
  }
}
