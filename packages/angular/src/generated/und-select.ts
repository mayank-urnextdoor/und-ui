// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/select.js';
import type { UndSelect as UndSelectElement } from '@und-ui/core';

/** Chooses one option from a list.
 *
 * Native events (`change`, `input`) are not outputs: bind them on the
 * element as usual, for example `(change)="..."`. */
@Component({
  selector: 'und-select',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSelect {
  readonly #el: UndSelectElement = inject<ElementRef<UndSelectElement>>(ElementRef).nativeElement;

  /** `auto` chooses per browser; `native` always keeps the native select; `custom` always renders the ARIA listbox. */
  @Input()
  set mode(value: UndSelectElement['mode']) {
    this.#el.mode = value;
  }
  get mode(): UndSelectElement['mode'] {
    return this.#el.mode;
  }

  /** Size of the control. */
  @Input()
  set size(value: UndSelectElement['size']) {
    this.#el.size = value;
  }
  get size(): UndSelectElement['size'] {
    return this.#el.size;
  }

  /** Visible label text, shown above the select as on `und-text-field`. It is also the accessible name; a `<label for>` on the inner select, `aria-labelledby` or `aria-label` works too. */
  @Input()
  set label(value: UndSelectElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSelectElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, announced as the select's description. */
  @Input()
  set description(value: UndSelectElement['description']) {
    this.#el.description = value;
  }
  get description(): UndSelectElement['description'] {
    return this.#el.description;
  }

  /** Error message. Marks the select invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
  @Input()
  set error(value: UndSelectElement['error']) {
    this.#el.error = value;
  }
  get error(): UndSelectElement['error'] {
    return this.#el.error;
  }

  /** Text shown in the custom trigger while the value is empty. */
  @Input()
  set placeholder(value: UndSelectElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndSelectElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Form field name in custom mode. Defaults to the inner select's `name`. */
  @Input()
  set name(value: UndSelectElement['name']) {
    this.#el.name = value;
  }
  get name(): UndSelectElement['name'] {
    return this.#el.name;
  }

  /** Disables the control. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSelectElement['disabled'] {
    return this.#el.disabled;
  }

  /** Requires a non-empty value (the inner select's `required` also counts). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndSelectElement['required'] {
    return this.#el.required;
  }

  /** Whether the custom listbox is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndSelectElement['open'] {
    return this.#el.open;
  }

  /** The current value: the `value` of the selected option. */
  @Input()
  set value(value: UndSelectElement['value']) {
    this.#el.value = value;
  }
  get value(): UndSelectElement['value'] {
    return this.#el.value;
  }

  /** The custom listbox opened or closed. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
