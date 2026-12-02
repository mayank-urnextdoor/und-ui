// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/multi-select.js';
import type { UndMultiSelect as UndMultiSelectElement } from '@und-ui/core';

/** Chooses several options from a list.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-multi-select',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMultiSelect {
  readonly #el: UndMultiSelectElement = inject<ElementRef<UndMultiSelectElement>>(ElementRef).nativeElement;

  /** The chosen values. Until it is set, options marked `selected` are the chosen ones. */
  @Input()
  set value(value: UndMultiSelectElement['value']) {
    this.#el.value = value;
  }
  get value(): UndMultiSelectElement['value'] {
    return this.#el.value;
  }

  /** Options as data. When set, light-DOM options are ignored. */
  @Input()
  set options(value: UndMultiSelectElement['options']) {
    this.#el.options = value;
  }
  get options(): UndMultiSelectElement['options'] {
    return this.#el.options;
  }

  /** Visible label text, shown above the trigger and used as its accessible name. */
  @Input()
  set label(value: UndMultiSelectElement['label']) {
    this.#el.label = value;
  }
  get label(): UndMultiSelectElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, announced as the trigger's description. */
  @Input()
  set description(value: UndMultiSelectElement['description']) {
    this.#el.description = value;
  }
  get description(): UndMultiSelectElement['description'] {
    return this.#el.description;
  }

  /** Error message. Marks the control invalid and shows the message with a visually hidden "Error:" prefix. */
  @Input()
  set error(value: UndMultiSelectElement['error']) {
    this.#el.error = value;
  }
  get error(): UndMultiSelectElement['error'] {
    return this.#el.error;
  }

  /** Text shown in the trigger while nothing is chosen. */
  @Input()
  set placeholder(value: UndMultiSelectElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndMultiSelectElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Form field name; each chosen value is submitted as its own entry. */
  @Input()
  set name(value: UndMultiSelectElement['name']) {
    this.#el.name = value;
  }
  get name(): UndMultiSelectElement['name'] {
    return this.#el.name;
  }

  /** Size of the control. */
  @Input()
  set size(value: UndMultiSelectElement['size']) {
    this.#el.size = value;
  }
  get size(): UndMultiSelectElement['size'] {
    return this.#el.size;
  }

  /** Disables the control. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndMultiSelectElement['disabled'] {
    return this.#el.disabled;
  }

  /** Requires at least one choice. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndMultiSelectElement['required'] {
    return this.#el.required;
  }

  /** Whether the listbox is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndMultiSelectElement['open'] {
    return this.#el.open;
  }

  /** Shows the choices as removable tokens below the trigger; the trigger then only shows the count. */
  @Input({ transform: booleanAttribute })
  set tokens(value: boolean) {
    this.#el.tokens = value;
  }
  get tokens(): UndMultiSelectElement['tokens'] {
    return this.#el.tokens;
  }

  /** Most labels listed in the trigger before it switches to "N selected". */
  @Input()
  set summaryMax(value: UndMultiSelectElement['summaryMax']) {
    this.#el.summaryMax = value;
  }
  get summaryMax(): UndMultiSelectElement['summaryMax'] {
    return this.#el.summaryMax;
  }

  /** Trigger text for a count; `{count}` is replaced. */
  @Input()
  set selectedMessage(value: UndMultiSelectElement['selectedMessage']) {
    this.#el.selectedMessage = value;
  }
  get selectedMessage(): UndMultiSelectElement['selectedMessage'] {
    return this.#el.selectedMessage;
  }

  /** Accessible name of each token's remove button; `{label}` is replaced. */
  @Input()
  set removeLabel(value: UndMultiSelectElement['removeLabel']) {
    this.#el.removeLabel = value;
  }
  get removeLabel(): UndMultiSelectElement['removeLabel'] {
    return this.#el.removeLabel;
  }

  /** The listbox opened or closed. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
