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

  /** Where the custom listbox opens: `popover` (default), `bottom-sheet` (a sheet from the bottom edge, where the list owns the keyboard) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
  @Input()
  set presentation(value: UndSelectElement['presentation']) {
    this.#el.presentation = value;
  }
  get presentation(): UndSelectElement['presentation'] {
    return this.#el.presentation;
  }

  /** Look of the custom trigger: `default` (bordered field) or `ghost` (borderless, sized to its text, for toolbars). */
  @Input()
  set variant(value: UndSelectElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndSelectElement['variant'] {
    return this.#el.variant;
  }

  /** Hides the label (and description) visually; the label stays the accessible name. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndSelectElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Shows an "optional" marker after the label. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndSelectElement['optional'] {
    return this.#el.optional;
  }

  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, swaps the chevron for a status icon and shows `status-message`. */
  @Input()
  set status(value: UndSelectElement['status']) {
    this.#el.status = value;
  }
  get status(): UndSelectElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status`. */
  @Input()
  set statusMessage(value: UndSelectElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndSelectElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status or error message sits: `attached` (default, tucked under the trigger), `detached`, or `tooltip` (only the icon; the status message is its tooltip and part of the trigger's description). */
  @Input()
  set statusVariant(value: UndSelectElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndSelectElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Shows a clear button while a non-empty option is selected (custom mode). Clearing selects the option with an empty value, or none. */
  @Input({ transform: booleanAttribute })
  set clearable(value: boolean) {
    this.#el.clearable = value;
  }
  get clearable(): UndSelectElement['clearable'] {
    return this.#el.clearable;
  }

  /** Accessible name of the clear button. */
  @Input()
  set clearLabel(value: UndSelectElement['clearLabel']) {
    this.#el.clearLabel = value;
  }
  get clearLabel(): UndSelectElement['clearLabel'] {
    return this.#el.clearLabel;
  }

  /** How the custom trigger shows an option with a `data-description`: `label` (default, the label only), `inline` (label and description on one line) or `stacked` (the description on a second line). */
  @Input()
  set valueLayout(value: UndSelectElement['valueLayout']) {
    this.#el.valueLayout = value;
  }
  get valueLayout(): UndSelectElement['valueLayout'] {
    return this.#el.valueLayout;
  }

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
