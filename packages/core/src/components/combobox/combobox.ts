import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { announce } from '../../controllers/live-announcer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController } from '../../controllers/positioner.js';
import { containsComposed, isServer } from '../../utils/ssr-safe.js';
import {
  indexFromEvent,
  hostLabels,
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
  watchTargets,
  type HostFieldParts,
} from '../shared/field-parts.js';
import { comboboxStyles } from './combobox.styles.js';
import type { FieldStatusType } from '../form-field/field-helpers.js';
import {
  renderStatusIcon,
  shownStatus,
  syncLabelParts,
  syncStatusMessage,
  type SelectStatusVariant,
} from '../listbox/field-extras.js';

export type { ListboxOption as ComboboxOption } from '../listbox/listbox.js';
export type ComboboxFilter = 'contains' | 'starts-with' | 'none';
export type ComboboxSize = 'sm' | 'md' | 'lg';

export interface ComboboxSearchDetail {
  /** The text typed by the user. */
  query: string;
}

export interface ComboboxOpenChangeDetail {
  open: boolean;
}

/**
 * An editable combobox (ARIA 1.2, list autocomplete): a text input that
 * filters a listbox of suggestions. DOM focus stays in the input and the
 * highlighted option is conveyed with `aria-activedescendant`, so the input,
 * the listbox and the options all live in one shadow root.
 *
 * Options come from light-DOM `<option>` / `<optgroup>` children (directly or
 * inside a `<datalist>`) or from the `options` property. For server-side
 * search, set `filter="none"`, listen for `und-search`, toggle `loading` and
 * replace the options.
 *
 * By default the value must be one of the options (strict): on commit,
 * unmatched text reverts to the selected option. With `allow-custom-value` the
 * typed text becomes the value. IME composition never filters, commits or
 * submits mid-composition.
 *
 * @summary A text input with a filtered list of suggestions.
 * @tag und-combobox
 *
 * @slot - `<option>` and `<optgroup>` elements, or a `<datalist>` with them.
 * @slot label - The visible label (created from the `label` property).
 * @slot description - The description (created from the `description` property).
 * @slot error - The error message (created from the `error` property).
 * @slot popup-header - A note above the list in the popup (a heading such as "Filter by").
 * @slot popup-footer - A note below the list in the popup (a key hint such as "Arrow keys move, Enter picks").
 *
 * @csspart base - The field box around the input.
 * @csspart input - The text input (`role="combobox"`).
 * @csspart toggle - The decorative chevron that opens the list on click.
 * @csspart popup - The popup that holds the listbox and the status message.
 * @csspart listbox - The listbox.
 * @csspart option - Each option.
 * @csspart group - An option group.
 * @csspart group-label - The label of an option group.
 * @csspart message - The "No results" / "Loading" message.
 *
 * @cssprop [--und-input-height] - Minimum block size (md).
 * @cssprop [--und-input-padding-inline] - Inline padding (md).
 * @cssprop [--und-input-font-size] - Font size (md).
 * @cssprop [--und-input-min-inline-size] - Minimum inline size.
 * @cssprop [--und-input-border-color] - Border color.
 * @cssprop [--und-input-bg] - Background color.
 * @cssprop [--und-input-radius] - Corner radius.
 * @cssprop [--und-listbox-max-height] - Maximum block size of the popup.
 * @cssprop [--und-listbox-radius] - Corner radius of the popup.
 * @cssprop [--und-focus-ring-color] - Focus ring color.
 *
 * @fires input - The text changed (native, from the input) or an option was picked.
 * @fires change - The value was committed (option picked, or text committed on Enter or blur).
 * @fires {CustomEvent<ComboboxSearchDetail>} und-search - The user typed; use it to load options asynchronously.
 * @fires {CustomEvent<ComboboxOpenChangeDetail>} und-open-change - The listbox opened or closed.
 *
 * @cssstate open - The listbox is open.
 */
export class UndCombobox extends UndElement {
  static override tagName = 'und-combobox';
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override referenceTarget = 'input';
  static override styles = comboboxStyles;

  static override properties = {
    value: {},
    label: {},
    description: {},
    error: {},
    placeholder: {},
    name: { reflect: true },
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
    filter: { reflect: true },
    allowCustomValue: { type: Boolean, attribute: 'allow-custom-value', reflect: true },
    loading: { type: Boolean, reflect: true },
    debounce: { type: Number },
    noResultsText: { attribute: 'no-results-text' },
    loadingText: { attribute: 'loading-text' },
    options: { attribute: false },
    inputValue: { attribute: false },
    openOnFocus: { type: Boolean, attribute: 'open-on-focus', reflect: true },
    maxResults: { type: Number, attribute: 'max-results' },
    labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
    optional: { type: Boolean, reflect: true },
    status: { reflect: true },
    statusMessage: { attribute: 'status-message' },
    statusVariant: { attribute: 'status-variant', reflect: true },
  };

  /**
   * Opens the list (unfiltered) when the input is clicked or focused with the
   * pointer, before anything is typed.
   * @attr open-on-focus
   */
  declare openOnFocus: boolean;

  /**
   * Most options shown at once (0: no limit).
   * @attr max-results
   */
  declare maxResults: number;

  /**
   * Hides the label (and description) visually; the label stays the
   * accessible name.
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  /**
   * Shows an "optional" marker after the label.
   * @attr optional
   */
  declare optional: boolean;

  /**
   * Non-blocking status: `warning` or `success` (an error is the `error`
   * property). Colours the border, shows a status icon and `status-message`.
   * @attr status
   */
  declare status: FieldStatusType | undefined;

  /**
   * Message shown for `status`.
   * @attr status-message
   */
  declare statusMessage: string | undefined;

  /**
   * Where the status or error message sits: `attached` (default, tucked under
   * the field), `detached`, or `tooltip` (only the icon).
   * @attr status-variant
   */
  declare statusVariant: SelectStatusVariant;

  /**
   * The committed value: the selected option's `value`, or the typed text
   * with `allow-custom-value`. The attribute sets the initial (and reset) value.
   * @attr value
   */
  declare value: string;

  /**
   * Visible label text, shown above the input as on `und-text-field`. It is
   * also the accessible name; a `<label for>`, `aria-labelledby` or
   * `aria-label` on the element works too.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the label, announced as the input's description.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message. Marks the input invalid (`aria-invalid`, a custom
   * validity error) and shows the message, prefixed with a visually hidden
   * "Error:". A native "required" message also shows after a failed submit.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Placeholder text of the input.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Form field name.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Size of the control.
   * @attr size
   */
  declare size: ComboboxSize;

  /**
   * Disables the control.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Requires a non-empty value.
   * @attr required
   */
  declare required: boolean;

  /**
   * Whether the listbox is open.
   * @attr open
   */
  declare open: boolean;

  /**
   * How typed text filters the options. `none` shows every option, for
   * filtering on the server through `und-search`.
   * @attr filter
   */
  declare filter: ComboboxFilter;

  /**
   * Accept free text as the value instead of only listed options.
   * @attr allow-custom-value
   */
  declare allowCustomValue: boolean;

  /**
   * Shows a loading state in the popup (sets `aria-busy` on the listbox).
   * @attr loading
   */
  declare loading: boolean;

  /**
   * Delay in ms before `und-search` fires after typing (0 fires at once).
   * @attr debounce
   */
  declare debounce: number;

  /**
   * Text shown (and announced) when no option matches.
   * @attr no-results-text
   */
  declare noResultsText: string;

  /**
   * Text shown while `loading`.
   * @attr loading-text
   */
  declare loadingText: string;

  /** Options as data. When set, light-DOM options are ignored. */
  declare options: ListboxOption[] | undefined;

  /** The text currently in the input. */
  declare inputValue: string;

  #active = -1;

  /** Position of the highlighted option in the visible list, or -1. */
  protected get active(): number {
    return this.#active;
  }

  protected set active(value: number) {
    const old = this.#active;
    if (old === value) return;
    this.#active = value;
    this.requestUpdate('active', old);
  }

  /**
   * Builds the polite announcement for the number of visible options.
   * Override it to localise.
   */
  resultsMessage: (count: number) => string = (count) =>
    `${count} ${count === 1 ? 'result' : 'results'} available`;

  #lightOptions: ListboxOption[] = [];
  /** Text typed since the list was last reset; `null` shows every option. */
  #query: string | null = null;
  #composing = false;
  #formDisabled = false;
  #labelText = '';
  #describedText = '';
  #nativeError = '';
  #parts: HostFieldParts | undefined;
  #refObserver: MutationObserver | undefined;
  #observer: MutationObserver | undefined;
  #searchTimer: ReturnType<typeof setTimeout> | undefined;
  #announceTimer: ReturnType<typeof setTimeout> | undefined;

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
    this.openOnFocus = false;
    this.maxResults = 0;
    this.labelHidden = false;
    this.optional = false;
    this.statusVariant = 'attached';
    this.value = '';
    this.inputValue = '';
    this.size = 'md';
    this.disabled = false;
    this.required = false;
    this.open = false;
    this.filter = 'contains';
    this.allowCustomValue = false;
    this.loading = false;
    this.debounce = 0;
    this.noResultsText = 'No results';
    this.loadingText = 'Loading…';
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
      attributeFilter: [
        'value',
        'label',
        'disabled',
        'aria-label',
        'aria-labelledby',
        'aria-describedby',
        'aria-invalid',
      ],
      characterData: true,
    });
    this.#refObserver ??= new MutationObserver(() => this.#readLight());
    this.addEventListener('invalid', this.#onInvalid);
    adoptLightStyles(this, fieldStyles);
    this.#readLight();
    queueMicrotask(() => this.#readLight());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#refObserver?.disconnect();
    this.removeEventListener('invalid', this.#onInvalid);
    clearTimeout(this.#searchTimer);
    clearTimeout(this.#announceTimer);
  }

  /** @internal */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.requestUpdate();
  }

  /** @internal */
  formResetCallback(): void {
    this.#query = null;
    this.open = false;
    this.value = this.getAttribute('value') ?? '';
    this.inputValue = this.#labelFor(this.value);
  }

  /** @internal */
  formStateRestoreCallback(state: string | File | FormData | null): void {
    if (typeof state === 'string') this.value = state;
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
    const labelledBy = idrefTargets(this, this.getAttribute('aria-labelledby'));
    const describedBy = idrefTargets(this, this.getAttribute('aria-describedby'));
    this.#labelText =
      labelsText(labelledBy, this) ||
      this.label ||
      labelsText(hostLabels(this), this) ||
      this.getAttribute('aria-label') ||
      '';
    // The shadow input cannot reference light-DOM ids, so mirror their text.
    this.#describedText = [labelsText(describedBy, this), this.description, this.#shownError]
      .filter(Boolean)
      .join(' ');
    if (this.#refObserver) {
      watchTargets(this.#refObserver, this, [...labelledBy, ...describedBy, ...hostLabels(this)]);
    }
    if (this.#query === null) this.inputValue = this.#labelFor(this.value);
    this.requestUpdate();
  }

  /** The error shown: the `error` property, or a native message after a failed submit. */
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
    if (!value) return '';
    return this.#all.find((option) => option.value === value)?.label ?? value;
  }

  /** Options visible for the current query. */
  #visible(): ListboxOption[] {
    const options = this.#all;
    const query = this.#query;
    const limit = (list: ListboxOption[]): ListboxOption[] =>
      this.maxResults > 0 ? list.slice(0, this.maxResults) : list;
    if (!query || this.filter === 'none') return limit(options);
    const locale = this.#locale.lang || undefined;
    const needle = query.toLocaleLowerCase(locale);
    return limit(
      options.filter((option) => {
        const label = option.label.toLocaleLowerCase(locale);
        return this.filter === 'starts-with' ? label.startsWith(needle) : label.includes(needle);
      }),
    );
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('label')) this.#labelText = this.label || this.#labelText;
    if (this.#nativeError && this.value) this.#nativeError = '';
    if (
      changed.has('description') ||
      changed.has('error') ||
      changed.has('status') ||
      changed.has('statusMessage') ||
      changed.has('labelHidden') ||
      changed.has('optional')
    ) {
      this.#readLight();
    }
    if (changed.has('value') && this.#query === null) this.inputValue = this.#labelFor(this.value);
    if (changed.has('open')) {
      if (this.open && this.#isDisabled) this.open = false;
      if (!this.open) {
        this.active = -1;
        this.#query = null;
      }
    }
  }

  protected override updated(changed: PropertyValues): void {
    this.setCustomState('open', this.open);
    if (!isServer) {
      this.internals.setFormValue(this.value);
      if (this.error) {
        this.internals.setValidity({ customError: true }, this.error, this.#input() ?? undefined);
      } else if (this.required && !this.value) {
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
        this.emit<ComboboxOpenChangeDetail>('und-open-change', { open: this.open });
      }
    }
    if (this.open && changed.has('active') && this.active >= 0) {
      this.renderRoot
        .querySelector(`#${optionId(this.active)}`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }
  }

  /** Label, description and error as light-DOM parts, created on first use. */
  #syncParts(): void {
    if (
      !this.#parts &&
      (this.label || this.description || this.error || this.#nativeError || this.statusMessage)
    ) {
      this.#parts = createHostParts(this);
    }
    if (!this.#parts) return;
    this.id ||= createId('und-combobox');
    const error = this.#statusError;
    syncLabelParts(this.#parts, {
      label: this.labelHidden ? undefined : this.label,
      description: this.labelHidden ? undefined : this.description,
      marker: this.required ? 'required' : this.optional ? 'optional' : undefined,
      forId: this.id,
    });
    syncStatusMessage(
      this.#parts,
      error,
      shownStatus(error, this.status),
      this.statusMessage ?? '',
      this.statusVariant,
    );
  }

  #setValue(value: string): void {
    if (value === this.value) return;
    this.value = value;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** Picks an option as the user. */
  #pick(option: ListboxOption | undefined): void {
    if (!option || option.disabled) return;
    this.#query = null;
    this.inputValue = option.label;
    this.open = false;
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.#setValue(option.value);
  }

  /** Commits the typed text (Enter without a highlighted option, blur). */
  #commitText(): void {
    const text = this.inputValue;
    const locale = this.#locale.lang || undefined;
    const lower = text.trim().toLocaleLowerCase(locale);
    const match = this.#all.find(
      (option) => !option.disabled && option.label.toLocaleLowerCase(locale) === lower,
    );
    this.#query = null;
    if (match) {
      this.inputValue = match.label;
      this.#setValue(match.value);
    } else if (!lower) {
      this.#setValue('');
    } else if (this.allowCustomValue) {
      this.#setValue(text);
    } else {
      this.inputValue = this.#labelFor(this.value);
    }
  }

  #onQuery(): void {
    this.#query = this.inputValue;
    this.active = -1;
    if (!this.#isDisabled) this.open = true;
    clearTimeout(this.#searchTimer);
    const query = this.inputValue;
    const search = (): void => {
      this.emit<ComboboxSearchDetail>('und-search', { query });
    };
    if (this.debounce > 0) this.#searchTimer = setTimeout(search, this.debounce);
    else search();
    clearTimeout(this.#announceTimer);
    this.#announceTimer = setTimeout(() => {
      if (!this.open || this.loading) return;
      const count = this.#visible().length;
      void announce(count === 0 ? this.noResultsText : this.resultsMessage(count));
    }, 500);
  }

  #onInput = (event: InputEvent): void => {
    this.inputValue = (event.target as HTMLInputElement).value;
    if (event.isComposing || this.#composing) return;
    this.#onQuery();
  };

  #onCompositionStart = (): void => {
    this.#composing = true;
  };

  #onCompositionEnd = (event: CompositionEvent): void => {
    this.#composing = false;
    this.inputValue = (event.target as HTMLInputElement).value;
    this.#onQuery();
  };

  #openAt(edge: 1 | -1): void {
    const visible = this.#visible();
    const selected = visible.findIndex((option) => option.value === this.value && this.value);
    this.open = true;
    this.active = selected >= 0 ? selected : this.#step(visible, edge === 1 ? -1 : 0, edge);
  }

  /** Next enabled position from `from`, wrapping around. */
  #step(visible: ListboxOption[], from: number, step: 1 | -1): number {
    const count = visible.length;
    for (let i = 1; i <= count; i += 1) {
      const index = (((from + step * i) % count) + count) % count;
      if (!visible[index]?.disabled) return index;
    }
    return -1;
  }

  #onKeydown = (event: KeyboardEvent): void => {
    // IME: keys that confirm or navigate a composition belong to the IME.
    if (event.isComposing || event.keyCode === 229 || this.#isDisabled) return;
    const visible = this.#visible();
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.open && event.altKey) this.open = true;
        else if (!this.open) this.#openAt(1);
        else if (!event.altKey) this.active = this.#step(visible, this.active, 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (event.altKey) this.open = false;
        else if (!this.open) this.#openAt(-1);
        else this.active = this.#step(visible, this.active < 0 ? 0 : this.active, -1);
        break;
      case 'Enter':
        if (this.open && this.active >= 0) {
          event.preventDefault();
          this.#pick(visible[this.active]);
        } else {
          if (this.open) event.preventDefault();
          this.open = false;
          this.#commitText();
          // Implicit submission, as for a native text input in the form.
          if (!event.defaultPrevented) this.internals.form?.requestSubmit();
        }
        break;
      case 'Escape':
        // The dismissable layer closes an open list; a second Escape clears.
        if (!this.open && this.inputValue) {
          event.preventDefault();
          this.inputValue = '';
          this.#query = null;
          this.#setValue('');
        }
        break;
      case 'Home':
      case 'End':
      case 'ArrowLeft':
      case 'ArrowRight':
        // Caret keys edit the text; they return "focus" to the input.
        this.active = -1;
        break;
      default:
    }
  };

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (next instanceof Node && containsComposed(this, next)) return;
    this.open = false;
    this.#commitText();
  };

  get #statusError(): string {
    return this.label || this.description || this.error ? this.error || this.#nativeError : '';
  }

  #onInputClick = (): void => {
    if (this.#isDisabled || !this.openOnFocus || this.open) return;
    this.#openAt(1);
  };

  #onToggleClick = (): void => {
    if (this.#isDisabled) return;
    if (this.open) this.open = false;
    else this.#openAt(1);
    this.#input()?.focus();
  };

  #onPopupMouseDown = (event: MouseEvent): void => {
    // Keep DOM focus in the input.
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
    const message = this.loading
      ? this.loadingText
      : visible.length === 0
        ? this.noResultsText
        : '';
    const status = shownStatus(this.#statusError, this.status);
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div part="base" class="field" ?data-disabled=${disabled} data-status=${status ?? nothing}>
        <slot name="start"></slot>
        <input
          id="input"
          part="input"
          class="input"
          type="text"
          role="combobox"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          aria-autocomplete="list"
          aria-expanded=${this.open ? 'true' : 'false'}
          aria-controls="listbox"
          aria-activedescendant=${this.open && this.active >= 0 ? optionId(this.active) : nothing}
          aria-label=${name}
          aria-describedby=${this.#describedText ? 'description' : nothing}
          aria-invalid=${this.#invalid ? 'true' : nothing}
          placeholder=${this.placeholder || nothing}
          ?disabled=${disabled}
          ?required=${this.required}
          .value=${this.inputValue}
          @input=${this.#onInput}
          @compositionstart=${this.#onCompositionStart}
          @compositionend=${this.#onCompositionEnd}
          @keydown=${this.#onKeydown}
          @focusout=${this.#onFocusOut}
          @click=${this.#onInputClick}
        />
        ${this.loading ? html`<span class="spinner" aria-hidden="true"></span>` : nothing}${renderStatusIcon(
          status,
          this.statusVariant === 'tooltip' ? (this.statusMessage ?? '') : '',
        )}
        <span
          part="toggle"
          class="toggle"
          aria-hidden="true"
          @mousedown=${this.#onPopupMouseDown}
          @click=${this.#onToggleClick}
        ></span>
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
        <slot name="popup-header"></slot>
        <div
          id="listbox"
          part="listbox"
          role="listbox"
          aria-label=${name}
          aria-busy=${this.loading ? 'true' : nothing}
          ?hidden=${visible.length === 0}
        >
          ${renderOptions(visible, {
            active: this.active,
            isSelected: (option) => option.value === this.value && this.value !== '',
          })}
        </div>
        ${message ? html`<div part="message" class="message">${message}</div>` : nothing}
        <slot name="popup-footer"></slot>
      </div>
      <slot name="error"></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-combobox': UndCombobox;
  }
}
