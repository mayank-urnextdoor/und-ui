// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/toggle-button-group.js';
import type { UndToggleButtonGroup as UndToggleButtonGroupElement } from '@und-ui/core';

/** A group of toggle buttons with single or multiple selection. */
@Component({
  selector: 'und-toggle-button-group',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndToggleButtonGroup {
  readonly #el: UndToggleButtonGroupElement = inject<ElementRef<UndToggleButtonGroupElement>>(ElementRef).nativeElement;

  /** Allows more than one pressed item. */
  @Input({ transform: booleanAttribute })
  set multiple(value: boolean) {
    this.#el.multiple = value;
  }
  get multiple(): UndToggleButtonGroupElement['multiple'] {
    return this.#el.multiple;
  }

  /** Values of the pressed items. As an attribute: space-separated values (use the property for values that contain spaces). The initial value is what a form reset restores. */
  @Input()
  set value(value: UndToggleButtonGroupElement['value']) {
    this.#el.value = value;
  }
  get value(): UndToggleButtonGroupElement['value'] {
    return this.#el.value;
  }

  /** Name submitted with the form data, once per pressed item. */
  @Input()
  set name(value: UndToggleButtonGroupElement['name']) {
    this.#el.name = value;
  }
  get name(): UndToggleButtonGroupElement['name'] {
    return this.#el.name;
  }

  /** Requires a selection: in single mode the pressed item cannot be cleared, and the form does not submit while nothing is pressed. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndToggleButtonGroupElement['required'] {
    return this.#el.required;
  }

  /** Disables every item. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndToggleButtonGroupElement['disabled'] {
    return this.#el.disabled;
  }

  /** `attached` joins the buttons into one strip; `separated` spaces them. */
  @Input()
  set variant(value: UndToggleButtonGroupElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndToggleButtonGroupElement['variant'] {
    return this.#el.variant;
  }

  /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
  @Input()
  set label(value: UndToggleButtonGroupElement['label']) {
    this.#el.label = value;
  }
  get label(): UndToggleButtonGroupElement['label'] {
    return this.#el.label;
  }

  /** Direction the buttons are laid out in. */
  @Input()
  set orientation(value: UndToggleButtonGroupElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndToggleButtonGroupElement['orientation'] {
    return this.#el.orientation;
  }

  /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
  @Input()
  set elevation(value: UndToggleButtonGroupElement['elevation']) {
    this.#el.elevation = value;
  }
  get elevation(): UndToggleButtonGroupElement['elevation'] {
    return this.#el.elevation;
  }

  /** The user changed the selection. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
