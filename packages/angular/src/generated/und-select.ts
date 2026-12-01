// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/select.js';
import type { UndSelect as UndSelectElement } from '@und-ui/core';

/** Chooses one option from a list.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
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

  /** Accessible name when there is no `<label>` for the inner select. */
  @Input()
  set label(value: UndSelectElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSelectElement['label'] {
    return this.#el.label;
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
