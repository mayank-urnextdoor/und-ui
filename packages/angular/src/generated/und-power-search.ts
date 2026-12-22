// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/power-search.js';
import type { UndPowerSearch as UndPowerSearchElement } from '@und-ui/core';

/** Structured search with filter tokens, operators and suggestions.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-power-search',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndPowerSearch {
  readonly #el: UndPowerSearchElement = inject<ElementRef<UndPowerSearchElement>>(ElementRef).nativeElement;

  /** The fields the user can filter by. */
  @Input()
  set fields(value: UndPowerSearchElement['fields']) {
    this.#el.fields = value;
  }
  get fields(): UndPowerSearchElement['fields'] {
    return this.#el.fields;
  }

  /** The applied filters. Set it to replace them. */
  @Input()
  set filters(value: UndPowerSearchElement['filters']) {
    this.#el.filters = value;
  }
  get filters(): UndPowerSearchElement['filters'] {
    return this.#el.filters;
  }

  /** Accessible name of the search input. Default "Search". */
  @Input()
  set label(value: UndPowerSearchElement['label']) {
    this.#el.label = value;
  }
  get label(): UndPowerSearchElement['label'] {
    return this.#el.label;
  }

  /** Placeholder shown while there are no filters. */
  @Input()
  set placeholder(value: UndPowerSearchElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndPowerSearchElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Form field name; the form receives the query text. */
  @Input()
  set name(value: UndPowerSearchElement['name']) {
    this.#el.name = value;
  }
  get name(): UndPowerSearchElement['name'] {
    return this.#el.name;
  }

  /** Size of the control. */
  @Input()
  set size(value: UndPowerSearchElement['size']) {
    this.#el.size = value;
  }
  get size(): UndPowerSearchElement['size'] {
    return this.#el.size;
  }

  /** Disables the control. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndPowerSearchElement['disabled'] {
    return this.#el.disabled;
  }

  /** Shows the filters without letting the user change them. */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndPowerSearchElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Only structured filters: free text is not accepted. */
  @Input({ transform: booleanAttribute })
  set strict(value: boolean) {
    this.#el.strict = value;
  }
  get strict(): UndPowerSearchElement['strict'] {
    return this.#el.strict;
  }

  /** Hides the clear-all button. */
  @Input({ transform: booleanAttribute })
  set noClear(value: boolean) {
    this.#el.noClear = value;
  }
  get noClear(): UndPowerSearchElement['noClear'] {
    return this.#el.noClear;
  }

  /** Field key that free text is stored under (default `''`, a plain text search). */
  @Input()
  set contentField(value: UndPowerSearchElement['contentField']) {
    this.#el.contentField = value;
  }
  get contentField(): UndPowerSearchElement['contentField'] {
    return this.#el.contentField;
  }

  /** Maximum suggestions for typed text (the empty input lists every field). */
  @Input()
  set maxResults(value: UndPowerSearchElement['maxResults']) {
    this.#el.maxResults = value;
  }
  get maxResults(): UndPowerSearchElement['maxResults'] {
    return this.#el.maxResults;
  }

  /** Number of results the current filters match, shown at the end of the field ("5 results"). Unset: nothing is shown. */
  @Input()
  set resultCount(value: UndPowerSearchElement['resultCount']) {
    this.#el.resultCount = value;
  }
  get resultCount(): UndPowerSearchElement['resultCount'] {
    return this.#el.resultCount;
  }

  /** How a token is edited when activated: `popover` (default) opens a filter editor with field, operator and value selectors and Delete, Cancel and Apply; `inline` puts the filter back into the input to retype it. Free-text filters are always edited inline. */
  @Input()
  set editMode(value: UndPowerSearchElement['editMode']) {
    this.#el.editMode = value;
  }
  get editMode(): UndPowerSearchElement['editMode'] {
    return this.#el.editMode;
  }

  /** Whether the suggestions are open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndPowerSearchElement['open'] {
    return this.#el.open;
  }

  /** The text currently in the input. */
  @Input()
  set inputValue(value: UndPowerSearchElement['inputValue']) {
    this.#el.inputValue = value;
  }
  get inputValue(): UndPowerSearchElement['inputValue'] {
    return this.#el.inputValue;
  }

  /** The filters as query text (for example `status:open "road repair"`). Setting it parses the text with the current `fields`; invalid terms are dropped. */
  @Input()
  set value(value: UndPowerSearchElement['value']) {
    this.#el.value = value;
  }
  get value(): UndPowerSearchElement['value'] {
    return this.#el.value;
  }

  /** The filters changed; says how. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<unknown>>();
  /** The suggestions opened or closed. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean }>)),
    );
  }
}
