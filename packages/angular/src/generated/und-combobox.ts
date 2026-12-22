// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/combobox.js';
import type { UndCombobox as UndComboboxElement } from '@und-ui/core';

/** A text input with a filtered list of suggestions.
 *
 * Native events (`change`, `input`) are not outputs: bind them on the
 * element as usual, for example `(change)="..."`. */
@Component({
  selector: 'und-combobox',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCombobox {
  readonly #el: UndComboboxElement = inject<ElementRef<UndComboboxElement>>(ElementRef).nativeElement;

  /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
  @Input({ transform: booleanAttribute })
  set openOnFocus(value: boolean) {
    this.#el.openOnFocus = value;
  }
  get openOnFocus(): UndComboboxElement['openOnFocus'] {
    return this.#el.openOnFocus;
  }

  /** Most options shown at once (0: no limit). */
  @Input()
  set maxResults(value: UndComboboxElement['maxResults']) {
    this.#el.maxResults = value;
  }
  get maxResults(): UndComboboxElement['maxResults'] {
    return this.#el.maxResults;
  }

  /** Hides the label (and description) visually; the label stays the accessible name. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndComboboxElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Shows an "optional" marker after the label. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndComboboxElement['optional'] {
    return this.#el.optional;
  }

  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
  @Input()
  set status(value: UndComboboxElement['status']) {
    this.#el.status = value;
  }
  get status(): UndComboboxElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status`. */
  @Input()
  set statusMessage(value: UndComboboxElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndComboboxElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
  @Input()
  set statusVariant(value: UndComboboxElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndComboboxElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
  @Input()
  set value(value: UndComboboxElement['value']) {
    this.#el.value = value;
  }
  get value(): UndComboboxElement['value'] {
    return this.#el.value;
  }

  /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
  @Input()
  set label(value: UndComboboxElement['label']) {
    this.#el.label = value;
  }
  get label(): UndComboboxElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, announced as the input's description. */
  @Input()
  set description(value: UndComboboxElement['description']) {
    this.#el.description = value;
  }
  get description(): UndComboboxElement['description'] {
    return this.#el.description;
  }

  /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
  @Input()
  set error(value: UndComboboxElement['error']) {
    this.#el.error = value;
  }
  get error(): UndComboboxElement['error'] {
    return this.#el.error;
  }

  /** Placeholder text of the input. */
  @Input()
  set placeholder(value: UndComboboxElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndComboboxElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Form field name. */
  @Input()
  set name(value: UndComboboxElement['name']) {
    this.#el.name = value;
  }
  get name(): UndComboboxElement['name'] {
    return this.#el.name;
  }

  /** Size of the control. */
  @Input()
  set size(value: UndComboboxElement['size']) {
    this.#el.size = value;
  }
  get size(): UndComboboxElement['size'] {
    return this.#el.size;
  }

  /** Disables the control. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndComboboxElement['disabled'] {
    return this.#el.disabled;
  }

  /** Requires a non-empty value. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndComboboxElement['required'] {
    return this.#el.required;
  }

  /** Whether the listbox is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndComboboxElement['open'] {
    return this.#el.open;
  }

  /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
  @Input()
  set filter(value: UndComboboxElement['filter']) {
    this.#el.filter = value;
  }
  get filter(): UndComboboxElement['filter'] {
    return this.#el.filter;
  }

  /** Accept free text as the value instead of only listed options. */
  @Input({ transform: booleanAttribute })
  set allowCustomValue(value: boolean) {
    this.#el.allowCustomValue = value;
  }
  get allowCustomValue(): UndComboboxElement['allowCustomValue'] {
    return this.#el.allowCustomValue;
  }

  /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
  @Input({ transform: booleanAttribute })
  set loading(value: boolean) {
    this.#el.loading = value;
  }
  get loading(): UndComboboxElement['loading'] {
    return this.#el.loading;
  }

  /** Delay in ms before `und-search` fires after typing (0 fires at once). */
  @Input()
  set debounce(value: UndComboboxElement['debounce']) {
    this.#el.debounce = value;
  }
  get debounce(): UndComboboxElement['debounce'] {
    return this.#el.debounce;
  }

  /** Text shown (and announced) when no option matches. */
  @Input()
  set noResultsText(value: UndComboboxElement['noResultsText']) {
    this.#el.noResultsText = value;
  }
  get noResultsText(): UndComboboxElement['noResultsText'] {
    return this.#el.noResultsText;
  }

  /** Text shown while `loading`. */
  @Input()
  set loadingText(value: UndComboboxElement['loadingText']) {
    this.#el.loadingText = value;
  }
  get loadingText(): UndComboboxElement['loadingText'] {
    return this.#el.loadingText;
  }

  /** Options as data. When set, light-DOM options are ignored. */
  @Input()
  set options(value: UndComboboxElement['options']) {
    this.#el.options = value;
  }
  get options(): UndComboboxElement['options'] {
    return this.#el.options;
  }

  /** The text currently in the input. */
  @Input()
  set inputValue(value: UndComboboxElement['inputValue']) {
    this.#el.inputValue = value;
  }
  get inputValue(): UndComboboxElement['inputValue'] {
    return this.#el.inputValue;
  }

  /** Builds the polite announcement for the number of visible options. Override it to localise. */
  @Input()
  set resultsMessage(value: UndComboboxElement['resultsMessage']) {
    this.#el.resultsMessage = value;
  }
  get resultsMessage(): UndComboboxElement['resultsMessage'] {
    return this.#el.resultsMessage;
  }

  /** The user typed; use it to load options asynchronously. */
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
