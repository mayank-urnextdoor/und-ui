// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/checkbox-list.js';
import type { UndCheckboxList as UndCheckboxListElement } from '@und-ui/core';

/** A labelled list of checkbox options as card-like rows with descriptions.
 *
 * Native events (`change`) are not outputs: bind them on the
 * element as usual, for example `(change)="..."`. */
@Component({
  selector: 'und-checkbox-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCheckboxList {
  readonly #el: UndCheckboxListElement = inject<ElementRef<UndCheckboxListElement>>(ElementRef).nativeElement;

  /** Draws a hairline between rows. */
  @Input({ transform: booleanAttribute })
  set dividers(value: boolean) {
    this.#el.dividers = value;
  }
  get dividers(): UndCheckboxListElement['dividers'] {
    return this.#el.dividers;
  }

  /** Visible group label (referenced by `aria-labelledby`). */
  @Input()
  set label(value: UndCheckboxListElement['label']) {
    this.#el.label = value;
  }
  get label(): UndCheckboxListElement['label'] {
    return this.#el.label;
  }

  /** Help text for the group, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndCheckboxListElement['description']) {
    this.#el.description = value;
  }
  get description(): UndCheckboxListElement['description'] {
    return this.#el.description;
  }

  /** Error message for the group. Setting it marks the options invalid. */
  @Input()
  set error(value: UndCheckboxListElement['error']) {
    this.#el.error = value;
  }
  get error(): UndCheckboxListElement['error'] {
    return this.#el.error;
  }

  /** Name shared by the options and submitted with the form data (one entry per checked option). */
  @Input()
  set name(value: UndCheckboxListElement['name']) {
    this.#el.name = value;
  }
  get name(): UndCheckboxListElement['name'] {
    return this.#el.name;
  }

  /** Requires at least one checked option before the form submits. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndCheckboxListElement['required'] {
    return this.#el.required;
  }

  /** Disables every option. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndCheckboxListElement['disabled'] {
    return this.#el.disabled;
  }

  /** Values of the checked options, in DOM order. Setting it checks exactly those options. */
  @Input()
  set value(value: UndCheckboxListElement['value']) {
    this.#el.value = value;
  }
  get value(): UndCheckboxListElement['value'] {
    return this.#el.value;
  }
}
