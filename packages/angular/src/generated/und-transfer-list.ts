// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/transfer-list.js';
import type { UndTransferList as UndTransferListElement } from '@und-ui/core';

/** Chooses and orders a subset of options with two lists.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-transfer-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTransferList {
  readonly #el: UndTransferListElement = inject<ElementRef<UndTransferListElement>>(ElementRef).nativeElement;

  /** Options as data. When set, `<option>` children are ignored. */
  @Input()
  set options(value: UndTransferListElement['options']) {
    this.#el.options = value;
  }
  get options(): UndTransferListElement['options'] {
    return this.#el.options;
  }

  /** Accessible name of the whole control, shown above it. */
  @Input()
  set label(value: UndTransferListElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTransferListElement['label'] {
    return this.#el.label;
  }

  /** Hides the label visually; it stays the accessible name. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndTransferListElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Supporting text under the label. */
  @Input()
  set description(value: UndTransferListElement['description']) {
    this.#el.description = value;
  }
  get description(): UndTransferListElement['description'] {
    return this.#el.description;
  }

  /** Form field name; each selected value is submitted as its own entry. */
  @Input()
  set name(value: UndTransferListElement['name']) {
    this.#el.name = value;
  }
  get name(): UndTransferListElement['name'] {
    return this.#el.name;
  }

  /** Heading of the selected list. Default "Selected". */
  @Input()
  set selectedLabel(value: UndTransferListElement['selectedLabel']) {
    this.#el.selectedLabel = value;
  }
  get selectedLabel(): UndTransferListElement['selectedLabel'] {
    return this.#el.selectedLabel;
  }

  /** Heading of the available list. Default "Available". */
  @Input()
  set availableLabel(value: UndTransferListElement['availableLabel']) {
    this.#el.availableLabel = value;
  }
  get availableLabel(): UndTransferListElement['availableLabel'] {
    return this.#el.availableLabel;
  }

  /** Shows a search field that filters both lists by label, description and group. */
  @Input({ transform: booleanAttribute })
  set search(value: boolean) {
    this.#el.search = value;
  }
  get search(): UndTransferListElement['search'] {
    return this.#el.search;
  }

  /** Accessible name of the search field. Default "Search {label}". */
  @Input()
  set searchLabel(value: UndTransferListElement['searchLabel']) {
    this.#el.searchLabel = value;
  }
  get searchLabel(): UndTransferListElement['searchLabel'] {
    return this.#el.searchLabel;
  }

  /** Placeholder of the search field. */
  @Input()
  set searchPlaceholder(value: UndTransferListElement['searchPlaceholder']) {
    this.#el.searchPlaceholder = value;
  }
  get searchPlaceholder(): UndTransferListElement['searchPlaceholder'] {
    return this.#el.searchPlaceholder;
  }

  /** Shows "Add all" for the available options that can move. */
  @Input({ transform: booleanAttribute })
  set selectAll(value: boolean) {
    this.#el.selectAll = value;
  }
  get selectAll(): UndTransferListElement['selectAll'] {
    return this.#el.selectAll;
  }

  /** Shows "Clear" for the selected options that can move. */
  @Input({ transform: booleanAttribute })
  set clearable(value: boolean) {
    this.#el.clearable = value;
  }
  get clearable(): UndTransferListElement['clearable'] {
    return this.#el.clearable;
  }

  /** Lets the selected options be reordered with a handle on each row. */
  @Input({ transform: booleanAttribute })
  set reorderable(value: boolean) {
    this.#el.reorderable = value;
  }
  get reorderable(): UndTransferListElement['reorderable'] {
    return this.#el.reorderable;
  }

  /** Disables every transfer, reorder and bulk action. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTransferListElement['disabled'] {
    return this.#el.disabled;
  }

  /** Shown while nothing is selected. */
  @Input()
  set selectedEmptyText(value: UndTransferListElement['selectedEmptyText']) {
    this.#el.selectedEmptyText = value;
  }
  get selectedEmptyText(): UndTransferListElement['selectedEmptyText'] {
    return this.#el.selectedEmptyText;
  }

  /** Shown while every option is selected. */
  @Input()
  set availableEmptyText(value: UndTransferListElement['availableEmptyText']) {
    this.#el.availableEmptyText = value;
  }
  get availableEmptyText(): UndTransferListElement['availableEmptyText'] {
    return this.#el.availableEmptyText;
  }

  /** Shown in a list while the search matches none of its options. */
  @Input()
  set noResultsText(value: UndTransferListElement['noResultsText']) {
    this.#el.noResultsText = value;
  }
  get noResultsText(): UndTransferListElement['noResultsText'] {
    return this.#el.noResultsText;
  }

  /** The selected values, in order. Until it is set, `<option selected>` children are selected. */
  @Input()
  set value(value: UndTransferListElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTransferListElement['value'] {
    return this.#el.value;
  }

  /** The selection changed; says how. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
