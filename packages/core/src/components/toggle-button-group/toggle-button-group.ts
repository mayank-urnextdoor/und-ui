import type { PropertyValues } from 'lit';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { RovingTabindexController } from '../../controllers/roving-tabindex.js';
import { isServer } from '../../utils/ssr-safe.js';
import { UndButtonGroup } from '../button-group/button-group.js';
import { createStrings } from '../shared/strings.js';

/** Detail of `und-change` on a toggle button group. */
export interface ToggleGroupChangeDetail {
  /** Values of the pressed items, in DOM order. */
  value: string[];
}

const strings = createStrings({
  /** Validation message when `required` is set and nothing is pressed. */
  valueMissing: 'Select at least one option.',
});

/** Replaces the built-in strings of `und-toggle-button-group` (for example with a Hindi bundle). */
export const setToggleButtonGroupStrings = strings.set;

type ToggleItem = HTMLElement & { pressed?: boolean; toggle?: boolean; disabled?: boolean };

const ITEMS = 'und-button, und-toggle-button, und-icon-button, button';

const tokens = (value: string | null): string[] => (value ?? '').split(/\s+/).filter(Boolean);

/**
 * A group of toggle buttons with single or multiple selection. Items are
 * `und-button` / `und-icon-button` (or native `<button>`) children with a
 * `value`; the group owns their pressed state (`aria-pressed`), keeps one
 * tab stop (arrow keys, Home and End move between items, mirrored in RTL
 * for the horizontal layout) and submits the pressed values under `name`
 * through `ElementInternals` (one entry per pressed item). In single mode,
 * pressing the pressed item clears the selection unless `required` is set.
 *
 * @summary A group of toggle buttons with single or multiple selection.
 * @tag und-toggle-button-group
 *
 * @slot - Toggle items: `und-button`, `und-icon-button` or `<button>` elements with a `value`.
 *
 * @fires {CustomEvent<ToggleGroupChangeDetail>} und-change - The user changed the selection.
 *
 * @cssprop [--und-button-group-gap] - Gap between buttons (separated).
 * @cssprop [--und-button-group-radius] - Corner radius of the outer corners (attached).
 */
export class UndToggleButtonGroup extends UndButtonGroup {
  static override tagName = 'und-toggle-button-group';
  static formAssociated = true;

  static override properties = {
    ...UndButtonGroup.properties,
    multiple: { type: Boolean, reflect: true },
    value: {
      converter: {
        fromAttribute: tokens,
        toAttribute: (value: string[]) => value.join(' '),
      },
    },
    name: { reflect: true },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  /**
   * Allows more than one pressed item.
   * @attr multiple
   */
  declare multiple: boolean;

  /**
   * Values of the pressed items. As an attribute: space-separated values
   * (use the property for values that contain spaces). The initial value is
   * what a form reset restores.
   * @attr value
   */
  declare value: string[];

  /**
   * Name submitted with the form data, once per pressed item.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Requires a selection: in single mode the pressed item cannot be cleared,
   * and the form does not submit while nothing is pressed.
   * @attr required
   */
  declare required: boolean;

  /**
   * Disables every item.
   * @attr disabled
   */
  declare disabled: boolean;

  readonly #dir = new LocaleDirController(this);
  #defaultValue: string[] | undefined;
  #formDisabled = false;
  readonly #roving = new RovingTabindexController(this, {
    // Inside a toolbar, the toolbar owns the arrow keys and the tab stop.
    getItems: () => (this.closest('und-toolbar') ? [] : this.items),
    orientation: 'both',
    getDirection: () => this.#dir.dir,
    isDisabled: (item) => this.#isDisabled(item as ToggleItem),
  });

  constructor() {
    super();
    this.variant = 'separated';
    this.multiple = false;
    this.value = [];
    this.required = false;
    this.disabled = false;
    this.addEventListener('click', this.#onClick);
    this.addEventListener('und-pressed-change', this.#onPressedChange);
  }

  /** The toggle items, in DOM order. */
  get items(): ToggleItem[] {
    if (isServer) return [];
    return [...this.children].filter((el): el is ToggleItem => el.matches(ITEMS));
  }

  /** The form the group belongs to. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** The group's validity (`valueMissing` when `required` and nothing is pressed). */
  get validity(): ValidityState {
    return this.internals.validity;
  }

  /** The message shown when the group is invalid. */
  get validationMessage(): string {
    return this.internals.validationMessage;
  }

  checkValidity(): boolean {
    return this.internals.checkValidity();
  }

  reportValidity(): boolean {
    return this.internals.reportValidity();
  }

  #isDisabled(item: ToggleItem): boolean {
    return (
      this.disabled ||
      this.#formDisabled ||
      item.disabled === true ||
      item.hasAttribute('disabled') ||
      item.getAttribute('aria-disabled') === 'true'
    );
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.#defaultValue ??= [...this.value];
  }

  /** @internal Form reset: restore the initial selection. */
  formResetCallback(): void {
    this.value = [...(this.#defaultValue ?? [])];
  }

  /** @internal An ancestor fieldset disabled the group. */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.requestUpdate();
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const pressed = this.#pressedValues();
    for (const item of this.items) {
      const on = pressed.includes(this.#valueOf(item));
      if (item.localName.startsWith('und-')) {
        item.toggle = true;
        item.pressed = on;
        if (this.disabled && !item.hasAttribute('disabled')) item.disabled = true;
      } else {
        item.setAttribute('aria-pressed', String(on));
        if (this.disabled) item.setAttribute('disabled', '');
      }
    }
    this.#roving.sync();
    this.#syncForm(pressed);
  }

  #valueOf(item: ToggleItem): string {
    return (item as HTMLButtonElement).value ?? item.getAttribute('value') ?? '';
  }

  /** Values to treat as pressed: single mode keeps at most one. */
  #pressedValues(): string[] {
    const known = new Set(this.items.map((item) => this.#valueOf(item)));
    const wanted = this.multiple ? this.value : this.value.slice(0, 1);
    return wanted.filter((value) => known.has(value));
  }

  #syncForm(pressed: string[]): void {
    const internals = this.internals;
    if (!this.name || pressed.length === 0) internals.setFormValue(null);
    else {
      const data = new FormData();
      for (const value of pressed) data.append(this.name, value);
      internals.setFormValue(data);
    }
    const missing = this.required && pressed.length === 0;
    if (missing) {
      internals.setValidity(
        { valueMissing: true },
        strings.get().valueMissing,
        this.items[0] ?? this,
      );
    } else internals.setValidity({});
    this.setCustomState('invalid', missing);
  }

  /** Native `<button>` items: the group handles the click itself. */
  #onClick = (event: MouseEvent): void => {
    const item = this.items.find((candidate) => candidate.contains(event.target as Node));
    if (!item || item.localName.startsWith('und-')) return;
    this.#toggle(item);
  };

  /** `und-button` items flip themselves; the group takes over (controlled mode). */
  #onPressedChange = (event: Event): void => {
    const item = this.items.find((candidate) => candidate === event.target);
    if (!item) return;
    event.preventDefault();
    event.stopPropagation();
    this.#toggle(item);
  };

  #toggle(item: ToggleItem): void {
    if (this.#isDisabled(item)) return;
    const value = this.#valueOf(item);
    const pressed = this.#pressedValues();
    const on = pressed.includes(value);
    let next: string[];
    if (this.multiple) {
      next = on ? pressed.filter((entry) => entry !== value) : [...pressed, value];
    } else if (on) {
      if (this.required) return;
      next = [];
    } else next = [value];
    // Report in DOM order, so the detail does not depend on click order.
    const order = this.items.map((entry) => this.#valueOf(entry));
    next.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    this.value = next;
    this.emit<ToggleGroupChangeDetail>('und-change', { value: [...next] });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-toggle-button-group': UndToggleButtonGroup;
  }
}
