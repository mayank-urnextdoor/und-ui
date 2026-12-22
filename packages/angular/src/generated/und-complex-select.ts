// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/complex-select.js';
import type { UndComplexSelect as UndComplexSelectElement } from '@und-ui/core';

/** A select-style trigger that opens custom content. */
@Component({
  selector: 'und-complex-select',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndComplexSelect {
  readonly #el: UndComplexSelectElement = inject<ElementRef<UndComplexSelectElement>>(ElementRef).nativeElement;

  /** Where the content opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
  @Input()
  set presentation(value: UndComplexSelectElement['presentation']) {
    this.#el.presentation = value;
  }
  get presentation(): UndComplexSelectElement['presentation'] {
    return this.#el.presentation;
  }

  /** Visible label text; also names the trigger and the popup. */
  @Input()
  set label(value: UndComplexSelectElement['label']) {
    this.#el.label = value;
  }
  get label(): UndComplexSelectElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label. */
  @Input()
  set description(value: UndComplexSelectElement['description']) {
    this.#el.description = value;
  }
  get description(): UndComplexSelectElement['description'] {
    return this.#el.description;
  }

  /** Error message shown under the trigger. */
  @Input()
  set error(value: UndComplexSelectElement['error']) {
    this.#el.error = value;
  }
  get error(): UndComplexSelectElement['error'] {
    return this.#el.error;
  }

  /** Trigger text while `trigger-label` is empty. */
  @Input()
  set placeholder(value: UndComplexSelectElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndComplexSelectElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** What the trigger shows: the current value in words. */
  @Input()
  set triggerLabel(value: UndComplexSelectElement['triggerLabel']) {
    this.#el.triggerLabel = value;
  }
  get triggerLabel(): UndComplexSelectElement['triggerLabel'] {
    return this.#el.triggerLabel;
  }

  /** Size of the trigger. */
  @Input()
  set size(value: UndComplexSelectElement['size']) {
    this.#el.size = value;
  }
  get size(): UndComplexSelectElement['size'] {
    return this.#el.size;
  }

  /** Disables the trigger. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndComplexSelectElement['disabled'] {
    return this.#el.disabled;
  }

  /** Shows the "required" marker after the label. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndComplexSelectElement['required'] {
    return this.#el.required;
  }

  /** Whether the popup is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndComplexSelectElement['open'] {
    return this.#el.open;
  }

  /** Where the popup opens relative to the trigger. */
  @Input()
  set placement(value: UndComplexSelectElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndComplexSelectElement['placement'] {
    return this.#el.placement;
  }

  /** Look of the trigger: `default` or `ghost`. */
  @Input()
  set variant(value: UndComplexSelectElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndComplexSelectElement['variant'] {
    return this.#el.variant;
  }

  /** Hides the label visually; it stays the accessible name. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndComplexSelectElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Shows an "optional" marker after the label. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndComplexSelectElement['optional'] {
    return this.#el.optional;
  }

  /** Non-blocking status: `warning` or `success`. */
  @Input()
  set status(value: UndComplexSelectElement['status']) {
    this.#el.status = value;
  }
  get status(): UndComplexSelectElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status`. */
  @Input()
  set statusMessage(value: UndComplexSelectElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndComplexSelectElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status or error message sits: `attached`, `detached` or `tooltip`. */
  @Input()
  set statusVariant(value: UndComplexSelectElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndComplexSelectElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** The popup opened or closed. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
