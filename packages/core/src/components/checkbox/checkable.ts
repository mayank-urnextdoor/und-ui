/**
 * Shared base for checkbox-like fields (checkbox, switch): a native
 * `<input type="checkbox">` in the light DOM, a `<label for>` that holds the
 * consumer's children (or the `label` text), description and error.
 */
import type { PropertyDeclarations, PropertyValues } from 'lit';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import { adoptChildren, createPart, PART_ATTRIBUTE } from '../form-field/field-helpers.js';

export abstract class UndCheckableElement extends UndFieldElement {
  /** BEM block of the light-DOM markup (`und-checkbox`, `und-switch`). */
  protected abstract readonly block: string;

  static override properties: PropertyDeclarations = {
    checked: { type: Boolean },
    defaultChecked: { type: Boolean, attribute: 'default-checked' },
    value: {},
  };

  /**
   * Whether the control is checked. The `checked` attribute also sets the
   * default restored by a form reset, as on a native checkbox.
   * @attr checked
   */
  declare checked: boolean;

  /**
   * Initial checked state, restored on form reset (defaults to the initial `checked`).
   * @attr default-checked
   */
  declare defaultChecked: boolean | undefined;

  /**
   * Value submitted with `name` when checked.
   * @attr value
   */
  declare value: string;

  constructor() {
    super();
    this.checked = false;
    this.value = 'on';
  }

  /** The native checkbox input. */
  get input(): HTMLInputElement | undefined {
    return this.control as HTMLInputElement | undefined;
  }

  /** Toggles the control as a user click would (fires `input` and `change`). */
  override click(): void {
    this.input?.click();
  }

  protected override findProvidedControl(): NativeControl | null {
    return this.querySelector<HTMLInputElement>(
      `:scope > input[type="checkbox"]:not([${PART_ATTRIBUTE}])`,
    );
  }

  protected override createControl(): NativeControl {
    const input = createPart('input', `${this.block}__input`, 'control');
    input.type = 'checkbox';
    return input;
  }

  protected override createLabel(): HTMLElement {
    const label = createPart('label', `${this.block}__label`, 'label');
    label.id = `${this.baseId}-label`;
    return label;
  }

  /** Decorative nodes placed right after the input (icon, thumb). */
  protected abstract decorate(control: HTMLElement, input: HTMLInputElement): void;

  protected override assemble(parts: FieldParts): void {
    const input = parts.control as HTMLInputElement;
    input.classList.add(`${this.block}__input`);
    if (input.hasAttribute(PART_ATTRIBUTE)) {
      // `default-checked` is also the initial state, as `checked` is on a native input.
      if (this.defaultChecked) this.checked = true;
      input.defaultChecked = this.defaultChecked ?? this.checked;
    } else {
      this.checked ||= input.checked;
      this.defaultChecked ??= input.defaultChecked;
      if (this.defaultChecked) this.checked = true;
      if (input.hasAttribute('value')) this.value = input.value;
    }
    const root = createPart('div', this.block, 'field');
    const control = createPart('span', `${this.block}__control`, 'box');
    control.append(input);
    this.decorate(control, input);
    // Consumer children (text, links) become the label content.
    this.hasLabelContent = adoptChildren(this, parts.label);
    root.append(control, parts.label, parts.description, parts.error);
    // Elements with slot="end" (a price, a badge) sit at the row's end.
    const ends = [...this.querySelectorAll(':scope > [slot="end"]')];
    if (ends.length > 0) {
      const end = createPart('span', `${this.block}__end`, 'end');
      end.append(...ends);
      root.append(end);
      root.classList.add(`${this.block}--has-end`);
    }
    this.prepend(root);
    input.addEventListener('change', () => this.syncFromInput());
    input.addEventListener('input', () => this.syncFromInput());
  }

  /** Copies the native state after a user toggle. */
  protected syncFromInput(): void {
    const input = this.input;
    if (input) this.checked = input.checked;
  }

  protected override resetControl(): void {
    const input = this.input;
    if (!input) return;
    input.checked = input.defaultChecked;
    this.checked = input.checked;
  }

  protected override updated(changed: PropertyValues<this>): void {
    const input = this.input;
    if (input) {
      if (changed.has('defaultChecked') && this.defaultChecked !== undefined) {
        input.defaultChecked = this.defaultChecked;
      }
      if (input.checked !== this.checked) input.checked = this.checked;
      input.value = this.value ?? 'on';
      this.setCustomState('checked', this.checked);
    }
    super.updated(changed);
  }
}
