// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/token.js';
import type { UndToken as UndTokenElement } from '@und-ui/core';

/** A tag or chip with an optional remove button. */
@Component({
  selector: 'und-token',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndToken {
  readonly #el: UndTokenElement = inject<ElementRef<UndTokenElement>>(ElementRef).nativeElement;

  /** Identifies the token in `und-remove`; defaults to its text. */
  @Input()
  set value(value: UndTokenElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTokenElement['value'] {
    return this.#el.value;
  }

  /** Shows the remove button. */
  @Input({ transform: booleanAttribute })
  set removable(value: boolean) {
    this.#el.removable = value;
  }
  get removable(): UndTokenElement['removable'] {
    return this.#el.removable;
  }

  /** Disables the remove button. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTokenElement['disabled'] {
    return this.#el.disabled;
  }

  /** Accessible name of the remove button; `{label}` is replaced by the token text. */
  @Input()
  set removeLabel(value: UndTokenElement['removeLabel']) {
    this.#el.removeLabel = value;
  }
  get removeLabel(): UndTokenElement['removeLabel'] {
    return this.#el.removeLabel;
  }

  /** The remove button was activated. */
  @Output() readonly undRemove = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-remove', (event) =>
      zone.run(() => this.undRemove.emit(event as CustomEvent<unknown>)),
    );
  }
}
