// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/typeahead.js';
import type { UndTypeahead as UndTypeaheadElement } from '@und-ui/core';

/** A search input with asynchronously loaded suggestions.
 *
 * Native events (`change`, `input`) are not outputs: bind them on the
 * element as usual, for example `(change)="..."`. */
@Component({
  selector: 'und-typeahead',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTypeahead {
  readonly #el: UndTypeaheadElement = inject<ElementRef<UndTypeaheadElement>>(ElementRef).nativeElement;

  /** Fewest characters that start a search and open the popup. */
  @Input()
  set minLength(value: UndTypeaheadElement['minLength']) {
    this.#el.minLength = value;
  }
  get minLength(): UndTypeaheadElement['minLength'] {
    return this.#el.minLength;
  }

  /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
  @Input()
  set filter(value: UndTypeaheadElement['filter']) {
    this.#el.filter = value;
  }
  get filter(): UndTypeaheadElement['filter'] {
    return this.#el.filter;
  }

  /** Delay in ms before `und-search` fires after typing (0 fires at once). */
  @Input()
  set debounce(value: UndTypeaheadElement['debounce']) {
    this.#el.debounce = value;
  }
  get debounce(): UndTypeaheadElement['debounce'] {
    return this.#el.debounce;
  }

  /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
  @Input({ transform: booleanAttribute })
  set openOnFocus(value: boolean) {
    this.#el.openOnFocus = value;
  }
  get openOnFocus(): UndTypeaheadElement['openOnFocus'] {
    return this.#el.openOnFocus;
  }

  /** Most options shown at once (0: no limit). */
  @Input()
  set maxResults(value: UndTypeaheadElement['maxResults']) {
    this.#el.maxResults = value;
  }
  get maxResults(): UndTypeaheadElement['maxResults'] {
    return this.#el.maxResults;
  }

  /** Hides the label (and description) visually; the label stays the accessible name. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndTypeaheadElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Shows an "optional" marker after the label. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndTypeaheadElement['optional'] {
    return this.#el.optional;
  }

  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
  @Input()
  set status(value: UndTypeaheadElement['status']) {
    this.#el.status = value;
  }
  get status(): UndTypeaheadElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status`. */
  @Input()
  set statusMessage(value: UndTypeaheadElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndTypeaheadElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
  @Input()
  set statusVariant(value: UndTypeaheadElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndTypeaheadElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
  @Input()
  set value(value: UndTypeaheadElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTypeaheadElement['value'] {
    return this.#el.value;
  }

  /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
  @Input()
  set label(value: UndTypeaheadElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTypeaheadElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, announced as the input's description. */
  @Input()
  set description(value: UndTypeaheadElement['description']) {
    this.#el.description = value;
  }
  get description(): UndTypeaheadElement['description'] {
    return this.#el.description;
  }

  /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
  @Input()
  set error(value: UndTypeaheadElement['error']) {
    this.#el.error = value;
  }
  get error(): UndTypeaheadElement['error'] {
    return this.#el.error;
  }

  /** Placeholder text of the input. */
  @Input()
  set placeholder(value: UndTypeaheadElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndTypeaheadElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Form field name. */
  @Input()
  set name(value: UndTypeaheadElement['name']) {
    this.#el.name = value;
  }
  get name(): UndTypeaheadElement['name'] {
    return this.#el.name;
  }

  /** Size of the control. */
  @Input()
  set size(value: UndTypeaheadElement['size']) {
    this.#el.size = value;
  }
  get size(): UndTypeaheadElement['size'] {
    return this.#el.size;
  }

  /** Disables the control. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTypeaheadElement['disabled'] {
    return this.#el.disabled;
  }

  /** Requires a non-empty value. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndTypeaheadElement['required'] {
    return this.#el.required;
  }

  /** Whether the listbox is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndTypeaheadElement['open'] {
    return this.#el.open;
  }

  /** Accept free text as the value instead of only listed options. */
  @Input({ transform: booleanAttribute })
  set allowCustomValue(value: boolean) {
    this.#el.allowCustomValue = value;
  }
  get allowCustomValue(): UndTypeaheadElement['allowCustomValue'] {
    return this.#el.allowCustomValue;
  }

  /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
  @Input({ transform: booleanAttribute })
  set loading(value: boolean) {
    this.#el.loading = value;
  }
  get loading(): UndTypeaheadElement['loading'] {
    return this.#el.loading;
  }

  /** Text shown (and announced) when no option matches. */
  @Input()
  set noResultsText(value: UndTypeaheadElement['noResultsText']) {
    this.#el.noResultsText = value;
  }
  get noResultsText(): UndTypeaheadElement['noResultsText'] {
    return this.#el.noResultsText;
  }

  /** Text shown while `loading`. */
  @Input()
  set loadingText(value: UndTypeaheadElement['loadingText']) {
    this.#el.loadingText = value;
  }
  get loadingText(): UndTypeaheadElement['loadingText'] {
    return this.#el.loadingText;
  }

  /** Options as data. When set, light-DOM options are ignored. */
  @Input()
  set options(value: UndTypeaheadElement['options']) {
    this.#el.options = value;
  }
  get options(): UndTypeaheadElement['options'] {
    return this.#el.options;
  }

  /** The text currently in the input. */
  @Input()
  set inputValue(value: UndTypeaheadElement['inputValue']) {
    this.#el.inputValue = value;
  }
  get inputValue(): UndTypeaheadElement['inputValue'] {
    return this.#el.inputValue;
  }

  /** Builds the polite announcement for the number of visible options. Override it to localise. */
  @Input()
  set resultsMessage(value: UndTypeaheadElement['resultsMessage']) {
    this.#el.resultsMessage = value;
  }
  get resultsMessage(): UndTypeaheadElement['resultsMessage'] {
    return this.#el.resultsMessage;
  }

  /** The user typed; load options for `detail.query`. `detail.signal` aborts when the search is superseded. */
  @Output() readonly undSearch = new EventEmitter<CustomEvent<unknown>>();
  /** The listbox opened or closed. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-search', (event) =>
      zone.run(() => this.undSearch.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
