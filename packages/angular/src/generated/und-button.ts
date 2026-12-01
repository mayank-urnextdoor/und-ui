// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/button.js';
import type { UndButton as UndButtonElement } from '@und-ui/core';

/** Triggers an action or submits a form. */
@Component({
  selector: 'und-button',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndButton {
  readonly #el: UndButtonElement = inject<ElementRef<UndButtonElement>>(ElementRef).nativeElement;

  /** Visual style. */
  @Input()
  set variant(value: UndButtonElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndButtonElement['variant'] {
    return this.#el.variant;
  }

  /** Color intent. */
  @Input()
  set tone(value: UndButtonElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndButtonElement['tone'] {
    return this.#el.tone;
  }

  /** Size of the button. */
  @Input()
  set size(value: UndButtonElement['size']) {
    this.#el.size = value;
  }
  get size(): UndButtonElement['size'] {
    return this.#el.size;
  }

  /** Behaviour inside a form, as on a native button. */
  @Input()
  set type(value: UndButtonElement['type']) {
    this.#el.type = value;
  }
  get type(): UndButtonElement['type'] {
    return this.#el.type;
  }

  /** Disables the button. It is removed from the tab order, as natively. For a focusable "disabled with explanation" button, use `loading` or wait for the planned `disabled-focusable` option. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndButtonElement['disabled'] {
    return this.#el.disabled;
  }

  /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
  @Input({ transform: booleanAttribute })
  set loading(value: boolean) {
    this.#el.loading = value;
  }
  get loading(): UndButtonElement['loading'] {
    return this.#el.loading;
  }

  /** Text announced through a polite live region when `loading` turns on. */
  @Input()
  set loadingLabel(value: UndButtonElement['loadingLabel']) {
    this.#el.loadingLabel = value;
  }
  get loadingLabel(): UndButtonElement['loadingLabel'] {
    return this.#el.loadingLabel;
  }

  /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner button). Prefer visible text when you can. */
  @Input()
  set label(value: UndButtonElement['label']) {
    this.#el.label = value;
  }
  get label(): UndButtonElement['label'] {
    return this.#el.label;
  }

  /** Name submitted with the form data when this button submits the form. */
  @Input()
  set name(value: UndButtonElement['name']) {
    this.#el.name = value;
  }
  get name(): UndButtonElement['name'] {
    return this.#el.name;
  }

  /** Value submitted with `name` when this button submits the form. */
  @Input()
  set value(value: UndButtonElement['value']) {
    this.#el.value = value;
  }
  get value(): UndButtonElement['value'] {
    return this.#el.value;
  }

  /** Stretches the button to the inline size of its container. */
  @Input({ transform: booleanAttribute })
  set fullWidth(value: boolean) {
    this.#el.fullWidth = value;
  }
  get fullWidth(): UndButtonElement['fullWidth'] {
    return this.#el.fullWidth;
  }
}
