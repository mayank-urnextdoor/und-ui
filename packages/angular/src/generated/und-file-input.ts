// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/file-input.js';
import type { UndFileInput as UndFileInputElement } from '@und-ui/core';

/** A labelled file input with drop zone, file list and validation messages.
 *
 * Native events (`change`) are not outputs: bind them on the
 * element as usual, for example `(change)="..."`. */
@Component({
  selector: 'und-file-input',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndFileInput {
  readonly #el: UndFileInputElement = inject<ElementRef<UndFileInputElement>>(ElementRef).nativeElement;

  /** Accepted file types, as on a native file input: extensions (`.pdf`), MIME types (`image/png`) or wildcards (`image/*`), comma-separated. */
  @Input()
  set accept(value: UndFileInputElement['accept']) {
    this.#el.accept = value;
  }
  get accept(): UndFileInputElement['accept'] {
    return this.#el.accept;
  }

  /** Allows choosing and dropping several files. */
  @Input({ transform: booleanAttribute })
  set multiple(value: boolean) {
    this.#el.multiple = value;
  }
  get multiple(): UndFileInputElement['multiple'] {
    return this.#el.multiple;
  }

  /** Largest accepted size of one file, in bytes. */
  @Input()
  set maxSize(value: UndFileInputElement['maxSize']) {
    this.#el.maxSize = value;
  }
  get maxSize(): UndFileInputElement['maxSize'] {
    return this.#el.maxSize;
  }

  /** Largest number of files (with `multiple`). */
  @Input()
  set maxFiles(value: UndFileInputElement['maxFiles']) {
    this.#el.maxFiles = value;
  }
  get maxFiles(): UndFileInputElement['maxFiles'] {
    return this.#el.maxFiles;
  }

  /** Prompt text in the drop zone, replacing the built-in "Drag a file here or click to browse". */
  @Input()
  set placeholder(value: UndFileInputElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndFileInputElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndFileInputElement['label']) {
    this.#el.label = value;
  }
  get label(): UndFileInputElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndFileInputElement['description']) {
    this.#el.description = value;
  }
  get description(): UndFileInputElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndFileInputElement['error']) {
    this.#el.error = value;
  }
  get error(): UndFileInputElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndFileInputElement['required'] {
    return this.#el.required;
  }

  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndFileInputElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndFileInputElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndFileInputElement['name']) {
    this.#el.name = value;
  }
  get name(): UndFileInputElement['name'] {
    return this.#el.name;
  }

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndFileInputElement['status']) {
    this.#el.status = value;
  }
  get status(): UndFileInputElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndFileInputElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndFileInputElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndFileInputElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndFileInputElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndFileInputElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndFileInputElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndFileInputElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }

  /** Some files were left out; the detail names them and why. */
  @Output() readonly undReject = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-reject', (event) =>
      zone.run(() => this.undReject.emit(event as CustomEvent<unknown>)),
    );
  }
}
