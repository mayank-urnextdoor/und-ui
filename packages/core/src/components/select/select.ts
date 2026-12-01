import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController } from '../../controllers/positioner.js';
import { TypeaheadController } from '../../controllers/typeahead.js';
import { containsComposed, isServer, supportsCss } from '../../utils/ssr-safe.js';
import {
  edgeEnabled,
  indexFromEvent,
  jumpEnabled,
  hostLabels,
  labelsText,
  nextEnabled,
  optionId,
  readOptions,
  renderOptions,
  valueMissingMessage,
  type ListboxOption,
} from '../listbox/listbox.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { selectLightStyles, selectStyles } from './select.styles.js';

export type SelectMode = 'auto' | 'native' | 'custom';
export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOpenChangeDetail {
  open: boolean;
}

/**
 * A single-choice select, built as progressive enhancement over a native
 * `<select>` in the light DOM. Without JavaScript (or before upgrade) the
 * native select works and submits as usual.
 *
 * - `native` mode keeps the native select as the control. Where customizable
 *   select is supported (`appearance: base-select`) its button, picker and
 *   options are styled; elsewhere it keeps the platform popup.
 * - `custom` mode renders an ARIA 1.2 select-only combobox with a listbox
 *   popup in the shadow root, built from the native options. The native
 *   select stays in the DOM as the value store and is disabled so it does not
 *   submit twice; the host submits through `ElementInternals`.
 * - `auto` (default) picks `native` where `appearance: base-select` is
 *   supported or the pointer is coarse (touch keeps the platform picker), and
 *   `custom` elsewhere.
 *
 * Label it like a native select: `<label for>` pointing at the inner
 * `<select>` id (its text is mirrored onto the custom trigger), the `label`
 * attribute, or `aria-label` on the host.
 *
 * @summary Chooses one option from a list.
 * @tag und-select
 *
 * @slot - A native `<select>` with `<option>` and `<optgroup>` children.
 *
 * @csspart trigger - The custom-mode combobox trigger.
 * @csspart value - The selected option text in the trigger.
 * @csspart listbox - The custom-mode listbox popup.
 * @csspart option - Each option in the listbox.
 * @csspart group - An option group.
 * @csspart group-label - The label of an option group.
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
 * @fires change - The user picked a different option (custom mode; in native mode the native `change` bubbles from the select).
 * @fires input - The user picked a different option (custom mode).
 * @fires {CustomEvent<SelectOpenChangeDetail>} und-open-change - The custom listbox opened or closed.
 *
 * @cssstate open - The custom listbox is open.
 * @cssstate custom - The element is in custom mode.
 */
export class UndSelect extends UndElement {
  static override tagName = 'und-select';
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = selectStyles;

  static override properties = {
    mode: { reflect: true },
    size: { reflect: true },
    label: {},
    placeholder: {},
    name: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
  };

  /**
   * `auto` chooses per browser; `native` always keeps the native select;
   * `custom` always renders the ARIA listbox.
   * @attr mode
   */
  declare mode: SelectMode;

  /**
   * Size of the control.
   * @attr size
   */
  declare size: SelectSize;

  /**
   * Accessible name when there is no `<label>` for the inner select.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Text shown in the custom trigger while the value is empty.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Form field name in custom mode. Defaults to the inner select's `name`.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Disables the control.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Requires a non-empty value (the inner select's `required` also counts).
   * @attr required
   */
  declare required: boolean;

  /**
   * Whether the custom listbox is open.
   * @attr open
   */
  declare open: boolean;

  #active = -1;

  /** Index of the visually focused option while open. */
  protected get active(): number {
    return this.#active;
  }

  protected set active(value: number) {
    const old = this.#active;
    if (old === value) return;
    this.#active = value;
    this.requestUpdate('active', old);
  }

  #select: HTMLSelectElement | null = null;
  #original = { disabled: false, required: false };
  #options: ListboxOption[] = [];
  #selectedIndex = -1;
  #resolved: 'native' | 'custom' = 'native';
  #labelText = '';
  #formDisabled = false;
  #observer: MutationObserver | undefined;
  #syncing = false;

  readonly #locale = new LocaleDirController(this);

  readonly #layer = new DismissableLayerController(this, {
    onDismiss: () => {
      this.open = false;
    },
  });

  readonly #positioner = new PositionerController(this, {
    getAnchor: () => this.#trigger(),
    getFloating: () => this.#listbox(),
    placement: 'bottom-start',
    offset: 4,
    getDirection: () => this.#locale.dir,
  });

  readonly #typeahead = new TypeaheadController(this, {
    listen: false,
    getItems: () => [...this.renderRoot.querySelectorAll<HTMLElement>('[role="option"]')],
    getActiveIndex: () => (this.open ? this.active : this.#selectedIndex),
    getLabel: (item) => {
      const option = this.#options[Number(item.dataset['index'])];
      return option && !option.disabled ? option.label : '';
    },
    getLocale: () => this.#locale.lang || undefined,
    onMatch: (index) => {
      if (this.open) this.active = index;
      else this.#commit(index);
    },
  });

  constructor() {
    super();
    this.mode = 'auto';
    this.size = 'md';
    this.disabled = false;
    this.required = false;
    this.open = false;
  }

  /** The current value: the `value` of the selected option. */
  get value(): string {
    return this.#select?.value ?? '';
  }

  set value(value: string) {
    if (!this.#select) return;
    this.#select.value = value;
    this.#sync();
  }

  /** Index of the selected option, or -1. */
  get selectedIndex(): number {
    return this.#select?.selectedIndex ?? -1;
  }

  /** The inner native `<select>`. */
  get select(): HTMLSelectElement | null {
    return this.#select;
  }

  /** The owning form, if any. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** Checks validity without reporting it (native or custom mode). */
  checkValidity(): boolean {
    if (this.#resolved === 'native') return this.#select?.checkValidity() ?? true;
    return this.internals.checkValidity();
  }

  /** Checks validity and shows the browser's message when invalid. */
  reportValidity(): boolean {
    if (this.#resolved === 'native') return this.#select?.reportValidity() ?? true;
    return this.internals.reportValidity();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    adoptLightStyles(this, selectLightStyles);
    this.#observer ??= new MutationObserver(() => this.#sync());
    this.#observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });
    this.#sync();
    // Labels that come later in the document are parsed after this element.
    queueMicrotask(() => this.#sync());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#restoreSelect();
    this.#select = null;
  }

  /** @internal */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.requestUpdate();
  }

  /** @internal */
  formResetCallback(): void {
    // The inner select is reset by the same form reset.
    queueMicrotask(() => this.#sync());
  }

  /** @internal */
  formStateRestoreCallback(state: string | File | FormData | null): void {
    if (typeof state === 'string') this.value = state;
  }

  get #isDisabled(): boolean {
    return this.disabled || this.#formDisabled || this.#original.disabled;
  }

  #trigger(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('#trigger');
  }

  #listbox(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('#listbox');
  }

  #resolveMode(): 'native' | 'custom' {
    if (this.mode === 'native' || this.mode === 'custom') return this.mode;
    if (supportsCss('appearance: base-select')) return 'native';
    return globalThis.matchMedia?.('(pointer: coarse)').matches ? 'native' : 'custom';
  }

  /** Re-reads the inner select and applies the mode to it. */
  #sync(): void {
    if (isServer || this.#syncing || !this.isConnected) return;
    this.#syncing = true;
    try {
      const select = this.querySelector<HTMLSelectElement>(':scope > select');
      if (select !== this.#select) {
        this.#restoreSelect();
        this.#select = select;
        if (select) this.#original = { disabled: select.disabled, required: select.required };
        else warnOnce('select:no-select', '<und-select> needs a native <select> child.');
      }
      this.#resolved = this.#resolveMode();
      if (select) {
        const custom = this.#resolved === 'custom';
        const disabled = custom || this.disabled || this.#original.disabled;
        if (select.disabled !== disabled) select.disabled = disabled;
        const required = !custom && (this.required || this.#original.required);
        if (select.required !== required) select.required = required;
        if (!custom && this.label && select.getAttribute('aria-label') !== this.label) {
          select.setAttribute('aria-label', this.label);
        }
        if (custom && !this.name && select.name) this.name = select.name;
        this.#options = readOptions(select.options);
        this.#selectedIndex = select.selectedIndex;
        this.#labelText =
          this.label ||
          labelsText([...select.labels, ...hostLabels(this)], this) ||
          this.getAttribute('aria-label') ||
          '';
      }
      this.requestUpdate();
    } finally {
      // Mutation records for our own changes arrive asynchronously; skip them.
      queueMicrotask(() => {
        this.#syncing = false;
      });
    }
  }

  #restoreSelect(): void {
    const select = this.#select;
    if (!select) return;
    select.disabled = this.#original.disabled;
    select.required = this.#original.required;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('mode') || changed.has('disabled') || changed.has('required')) this.#sync();
    if (changed.has('open')) this.#typeahead.reset();
    if (changed.has('open') && !this.open) this.active = -1;
    if (changed.has('open') && this.open) {
      if (this.#isDisabled || this.#resolved !== 'custom') this.open = false;
      else if (this.active < 0) {
        this.active =
          this.#selectedIndex >= 0 && !this.#options[this.#selectedIndex]?.disabled
            ? this.#selectedIndex
            : edgeEnabled(this.#options, 1);
      }
    }
  }

  protected override updated(changed: PropertyValues): void {
    const custom = this.#resolved === 'custom';
    const root = this.renderRoot as ShadowRoot & { referenceTarget?: string | null };
    if ('referenceTarget' in root) root.referenceTarget = custom ? 'trigger' : null;
    this.setCustomState('custom', custom);
    this.setCustomState('open', this.open);

    const select = this.#select;
    if (custom && select) {
      const value = select.selectedIndex >= 0 ? select.value : null;
      this.internals.setFormValue(value);
      const missing = (this.required || this.#original.required) && !select.value;
      if (missing) {
        this.internals.setValidity(
          { valueMissing: true },
          valueMissingMessage('select'),
          this.#trigger() ?? undefined,
        );
      } else {
        this.internals.setValidity({});
      }
    } else if (!isServer) {
      this.internals.setFormValue(null);
      this.internals.setValidity({});
    }

    if (changed.has('open')) this.#toggleListbox(changed.get('open') !== undefined);
    if (this.open && changed.has('active')) {
      this.renderRoot
        .querySelector(`#${optionId(this.active)}`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }
  }

  #toggleListbox(notify: boolean): void {
    const listbox = this.#listbox();
    const trigger = this.#trigger();
    if (this.open && listbox && trigger) {
      listbox.style.minInlineSize = `${trigger.offsetWidth}px`;
      if (!listbox.matches(':popover-open')) listbox.showPopover();
      void this.#positioner.start();
      this.#layer.activate();
    } else {
      this.#layer.deactivate();
      this.#positioner.stop();
      if (listbox?.matches(':popover-open')) listbox.hidePopover();
    }
    if (notify) this.emit<SelectOpenChangeDetail>('und-open-change', { open: this.open });
  }

  /** Selects the option at `index` as the user, firing `input` and `change`. */
  #commit(index: number): void {
    const select = this.#select;
    const option = this.#options[index];
    if (!select || !option || option.disabled) return;
    if (select.selectedIndex === index) return;
    select.selectedIndex = index;
    this.#sync();
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  #openAt(index: number): void {
    this.open = true;
    this.active = index;
  }

  #onTriggerClick = (): void => {
    if (this.#isDisabled) return;
    this.open = !this.open;
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (this.#isDisabled || event.isComposing || event.ctrlKey || event.metaKey) return;
    const options = this.#options;
    const { key, altKey } = event;
    const selected = this.#selectedIndex;
    const start =
      selected >= 0 && !options[selected]?.disabled ? selected : edgeEnabled(options, 1);

    if (!this.open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        if (key === ' ' && this.#typeahead.buffer && this.#typeahead.handleKeydown(event)) return;
        event.preventDefault();
        this.#openAt(start);
      } else if (key === 'Home' || key === 'End') {
        event.preventDefault();
        this.#openAt(edgeEnabled(options, key === 'Home' ? 1 : -1));
      } else {
        this.#typeahead.handleKeydown(event);
      }
      return;
    }

    let next: number | undefined;
    switch (key) {
      case 'ArrowDown':
        if (!altKey) next = nextEnabled(options, this.active, 1);
        break;
      case 'ArrowUp':
        if (altKey) {
          event.preventDefault();
          this.#commit(this.active);
          this.open = false;
          return;
        }
        next = nextEnabled(options, this.active, -1);
        break;
      case 'Home':
        next = edgeEnabled(options, 1);
        break;
      case 'End':
        next = edgeEnabled(options, -1);
        break;
      case 'PageDown':
        next = jumpEnabled(options, this.active, 10);
        break;
      case 'PageUp':
        next = jumpEnabled(options, this.active, -10);
        break;
      case ' ':
        if (this.#typeahead.buffer && this.#typeahead.handleKeydown(event)) return;
        event.preventDefault();
        this.#commit(this.active);
        this.open = false;
        return;
      case 'Enter':
        event.preventDefault();
        this.#commit(this.active);
        this.open = false;
        return;
      case 'Tab':
        this.#commit(this.active);
        this.open = false;
        return;
      default:
        this.#typeahead.handleKeydown(event);
        return;
    }
    event.preventDefault();
    if (next !== undefined && next !== -1) this.active = next;
  };

  #onListboxMouseDown = (event: MouseEvent): void => {
    // Keep focus (and the active descendant) on the trigger.
    event.preventDefault();
  };

  #onListboxPointerMove = (event: PointerEvent): void => {
    const index = indexFromEvent(event);
    if (index !== -1 && !this.#options[index]?.disabled) this.active = index;
  };

  #onListboxClick = (event: MouseEvent): void => {
    const index = indexFromEvent(event);
    if (index === -1 || this.#options[index]?.disabled) return;
    this.#commit(index);
    this.open = false;
    this.#trigger()?.focus();
  };

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (this.open && !(next instanceof Node && containsComposed(this, next))) this.open = false;
  };

  protected override render(): TemplateResult {
    if (this.#resolved !== 'custom') return html`<slot></slot>`;
    const disabled = this.#isDisabled;
    const selected = this.#options[this.#selectedIndex];
    const empty = !selected || selected.value === '';
    const placeholder = empty && this.placeholder;
    const name = this.#labelText;
    return html`<div
        id="trigger"
        part="trigger"
        class="trigger"
        role="combobox"
        tabindex=${disabled ? '-1' : '0'}
        aria-haspopup="listbox"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls="listbox"
        aria-label=${name || nothing}
        aria-activedescendant=${this.open && this.active >= 0 ? optionId(this.active) : nothing}
        aria-disabled=${disabled ? 'true' : nothing}
        aria-required=${this.required || this.#original.required ? 'true' : nothing}
        @click=${this.#onTriggerClick}
        @keydown=${this.#onKeydown}
        @focusout=${this.#onFocusOut}
      >
        <span part="value" class="value" ?data-placeholder=${placeholder}
          >${placeholder ? this.placeholder : (selected?.label ?? '')}</span
        ><span class="chevron" aria-hidden="true"></span>
      </div>
      <div
        id="listbox"
        part="listbox"
        class="popup"
        role="listbox"
        popover="manual"
        tabindex="-1"
        aria-label=${name || nothing}
        @mousedown=${this.#onListboxMouseDown}
        @pointermove=${this.#onListboxPointerMove}
        @click=${this.#onListboxClick}
      >
        ${renderOptions(this.#options, {
          active: this.active,
          isSelected: (_option, index) => index === this.#selectedIndex,
        })}
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-select': UndSelect;
  }
}
