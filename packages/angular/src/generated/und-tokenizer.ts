// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/tokenizer.js';
import type { UndTokenizer as UndTokenizerElement } from '@und-ui/core';

/** A tag input with removable tokens and optional suggestions.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-tokenizer',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTokenizer {
  readonly #el: UndTokenizerElement = inject<ElementRef<UndTokenizerElement>>(ElementRef).nativeElement;

  /** Hides the label (and description) visually; the label stays the accessible name. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndTokenizerElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Shows an "optional" marker after the label. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndTokenizerElement['optional'] {
    return this.#el.optional;
  }

  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
  @Input()
  set status(value: UndTokenizerElement['status']) {
    this.#el.status = value;
  }
  get status(): UndTokenizerElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status`. */
  @Input()
  set statusMessage(value: UndTokenizerElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndTokenizerElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
  @Input()
  set statusVariant(value: UndTokenizerElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndTokenizerElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Shows a button that removes every token while there are tokens. */
  @Input({ transform: booleanAttribute })
  set clearable(value: boolean) {
    this.#el.clearable = value;
  }
  get clearable(): UndTokenizerElement['clearable'] {
    return this.#el.clearable;
  }

  /** Accessible name of the clear-all button. */
  @Input()
  set clearLabel(value: UndTokenizerElement['clearLabel']) {
    this.#el.clearLabel = value;
  }
  get clearLabel(): UndTokenizerElement['clearLabel'] {
    return this.#el.clearLabel;
  }

  /** Tokens that do not fit on one line while the field is not focused: `wrap` (default, every token shows), `inline` (one line and a "+N more" count; focusing expands the field in place) or `layer` (the same, but the expanded field overlays the content below instead of pushing it down). */
  @Input()
  set overflow(value: UndTokenizerElement['overflow']) {
    this.#el.overflow = value;
  }
  get overflow(): UndTokenizerElement['overflow'] {
    return this.#el.overflow;
  }

  /** Text of the hidden-token count; `{count}` is replaced. */
  @Input()
  set moreLabel(value: UndTokenizerElement['moreLabel']) {
    this.#el.moreLabel = value;
  }
  get moreLabel(): UndTokenizerElement['moreLabel'] {
    return this.#el.moreLabel;
  }

  /** The token values. Set it to replace the tokens; the form gets one entry per value. Until it is set, `<option selected>` children are the first tokens. */
  @Input()
  set value(value: UndTokenizerElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTokenizerElement['value'] {
    return this.#el.value;
  }

  /** Suggestions as data. When set, light-DOM options are ignored. */
  @Input()
  set options(value: UndTokenizerElement['options']) {
    this.#el.options = value;
  }
  get options(): UndTokenizerElement['options'] {
    return this.#el.options;
  }

  /** Visible label text, shown above the field and used as its accessible name. */
  @Input()
  set label(value: UndTokenizerElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTokenizerElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, announced as the input's description. */
  @Input()
  set description(value: UndTokenizerElement['description']) {
    this.#el.description = value;
  }
  get description(): UndTokenizerElement['description'] {
    return this.#el.description;
  }

  /** Error message. Marks the input invalid and shows the message with a visually hidden "Error:" prefix. */
  @Input()
  set error(value: UndTokenizerElement['error']) {
    this.#el.error = value;
  }
  get error(): UndTokenizerElement['error'] {
    return this.#el.error;
  }

  /** Placeholder text of the input (hidden once there are tokens). */
  @Input()
  set placeholder(value: UndTokenizerElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndTokenizerElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Form field name; each token is submitted as its own entry. */
  @Input()
  set name(value: UndTokenizerElement['name']) {
    this.#el.name = value;
  }
  get name(): UndTokenizerElement['name'] {
    return this.#el.name;
  }

  /** Size of the control. */
  @Input()
  set size(value: UndTokenizerElement['size']) {
    this.#el.size = value;
  }
  get size(): UndTokenizerElement['size'] {
    return this.#el.size;
  }

  /** Disables the control. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTokenizerElement['disabled'] {
    return this.#el.disabled;
  }

  /** Requires at least one token. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndTokenizerElement['required'] {
    return this.#el.required;
  }

  /** Whether the suggestions are open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndTokenizerElement['open'] {
    return this.#el.open;
  }

  /** Maximum number of tokens (0 means no limit). */
  @Input()
  set max(value: UndTokenizerElement['max']) {
    this.#el.max = value;
  }
  get max(): UndTokenizerElement['max'] {
    return this.#el.max;
  }

  /** Accept free text as a token. When off, only listed options can be added. */
  @Input({ transform: booleanAttribute })
  set allowCustom(value: boolean) {
    this.#el.allowCustom = value;
  }
  get allowCustom(): UndTokenizerElement['allowCustom'] {
    return this.#el.allowCustom;
  }

  /** Allow the same value twice. */
  @Input({ transform: booleanAttribute })
  set allowDuplicates(value: boolean) {
    this.#el.allowDuplicates = value;
  }
  get allowDuplicates(): UndTokenizerElement['allowDuplicates'] {
    return this.#el.allowDuplicates;
  }

  /** Turn pending text into a token when focus leaves the control. */
  @Input({ transform: booleanAttribute })
  set addOnBlur(value: boolean) {
    this.#el.addOnBlur = value;
  }
  get addOnBlur(): UndTokenizerElement['addOnBlur'] {
    return this.#el.addOnBlur;
  }

  /** Characters that end a token while typing or pasting (Enter always does). */
  @Input()
  set separators(value: UndTokenizerElement['separators']) {
    this.#el.separators = value;
  }
  get separators(): UndTokenizerElement['separators'] {
    return this.#el.separators;
  }

  /** Accessible name of each remove button; `{label}` is replaced by the token text. */
  @Input()
  set removeLabel(value: UndTokenizerElement['removeLabel']) {
    this.#el.removeLabel = value;
  }
  get removeLabel(): UndTokenizerElement['removeLabel'] {
    return this.#el.removeLabel;
  }

  /** Announcement after adding; `{label}` is replaced. */
  @Input()
  set addedMessage(value: UndTokenizerElement['addedMessage']) {
    this.#el.addedMessage = value;
  }
  get addedMessage(): UndTokenizerElement['addedMessage'] {
    return this.#el.addedMessage;
  }

  /** Announcement after removing; `{label}` is replaced. */
  @Input()
  set removedMessage(value: UndTokenizerElement['removedMessage']) {
    this.#el.removedMessage = value;
  }
  get removedMessage(): UndTokenizerElement['removedMessage'] {
    return this.#el.removedMessage;
  }

  /** Announcement when the limit is reached; `{max}` is replaced. */
  @Input()
  set maxMessage(value: UndTokenizerElement['maxMessage']) {
    this.#el.maxMessage = value;
  }
  get maxMessage(): UndTokenizerElement['maxMessage'] {
    return this.#el.maxMessage;
  }

  /** The text currently in the input. */
  @Input()
  set inputValue(value: UndTokenizerElement['inputValue']) {
    this.#el.inputValue = value;
  }
  get inputValue(): UndTokenizerElement['inputValue'] {
    return this.#el.inputValue;
  }

  /** Tokens were added or removed; the detail says which. (`change` fires as well.) */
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
