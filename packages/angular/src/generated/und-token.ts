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

  /** Makes the token a button (icon and text): listen for `click`. The remove button stays a separate button after it. */
  @Input({ transform: booleanAttribute })
  set clickable(value: boolean) {
    this.#el.clickable = value;
  }
  get clickable(): UndTokenElement['clickable'] {
    return this.#el.clickable;
  }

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

  /** Height: `sm` 20px, `md` 24px, `lg` 28px. */
  @Input()
  set size(value: UndTokenElement['size']) {
    this.#el.size = value;
  }
  get size(): UndTokenElement['size'] {
    return this.#el.size;
  }

  /** Colour: `default` (a neutral tint) or a categorical colour (a tinted fill with dark text). */
  @Input()
  set color(value: UndTokenElement['color']) {
    this.#el.color = value;
  }
  get color(): UndTokenElement['color'] {
    return this.#el.color;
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
