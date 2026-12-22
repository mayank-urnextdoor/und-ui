// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/list-input.js';
import type { UndListInput as UndListInputElement } from '@und-ui/core';

/** An editable, optionally reorderable list of records of form controls.
 *
 * Native events (`change`) are not outputs: bind them on the
 * element as usual, for example `(change)="..."`. */
@Component({
  selector: 'und-list-input',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndListInput {
  readonly #el: UndListInputElement = inject<ElementRef<UndListInputElement>>(ElementRef).nativeElement;

  /** Visible label; names the list. */
  @Input()
  set label(value: UndListInputElement['label']) {
    this.#el.label = value;
  }
  get label(): UndListInputElement['label'] {
    return this.#el.label;
  }

  /** Hint under the label. */
  @Input()
  set description(value: UndListInputElement['description']) {
    this.#el.description = value;
  }
  get description(): UndListInputElement['description'] {
    return this.#el.description;
  }

  /** Singular noun for one record, used in button names and announcements ("tag", "guest"). */
  @Input()
  set itemName(value: UndListInputElement['itemName']) {
    this.#el.itemName = value;
  }
  get itemName(): UndListInputElement['itemName'] {
    return this.#el.itemName;
  }

  /** Shows the "Required" marker after the label. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndListInputElement['required'] {
    return this.#el.required;
  }

  /** Disables Add, Remove, reordering and every control. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndListInputElement['disabled'] {
    return this.#el.disabled;
  }

  /** Adds a reorder handle to each record. */
  @Input({ transform: booleanAttribute })
  set reorderable(value: boolean) {
    this.#el.reorderable = value;
  }
  get reorderable(): UndListInputElement['reorderable'] {
    return this.#el.reorderable;
  }

  /** Most records allowed; Add hides at the limit. */
  @Input()
  set maxItems(value: UndListInputElement['maxItems']) {
    this.#el.maxItems = value;
  }
  get maxItems(): UndListInputElement['maxItems'] {
    return this.#el.maxItems;
  }

  /** List status: `error`, `warning` or `success`, shown with `status-message` under the list. */
  @Input()
  set status(value: UndListInputElement['status']) {
    this.#el.status = value;
  }
  get status(): UndListInputElement['status'] {
    return this.#el.status;
  }

  /** Message for the list `status`. */
  @Input()
  set statusMessage(value: UndListInputElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndListInputElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Initial records as JSON (`[{"email":"a@b.co"}]`). Read the live records with `value`. */
  @Input()
  set initialValue(value: UndListInputElement['initialValue']) {
    this.#el.initialValue = value;
  }
  get initialValue(): UndListInputElement['initialValue'] {
    return this.#el.initialValue;
  }

  /** The records: one object per row, field name to control value. */
  @Input()
  set value(value: UndListInputElement['value']) {
    this.#el.value = value;
  }
  get value(): UndListInputElement['value'] {
    return this.#el.value;
  }
}
