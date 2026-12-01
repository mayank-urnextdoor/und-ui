// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/alert.js';
import type { UndAlert as UndAlertElement } from '@und-ui/core';

/** Shows a short, important message in context. */
@Component({
  selector: 'und-alert',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndAlert {
  readonly #el: UndAlertElement = inject<ElementRef<UndAlertElement>>(ElementRef).nativeElement;

  /** Color intent and default icon. */
  @Input()
  set tone(value: UndAlertElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndAlertElement['tone'] {
    return this.#el.tone;
  }

  /** Live region behaviour. `off` (default) for content present on load; `polite` (role `status`) or `assertive` (role `alert`) for messages that appear or change while the user works. */
  @Input()
  set live(value: UndAlertElement['live']) {
    this.#el.live = value;
  }
  get live(): UndAlertElement['live'] {
    return this.#el.live;
  }

  /** Shows a dismiss button. Pressing it fires `und-dismiss` and hides the alert. */
  @Input({ transform: booleanAttribute })
  set dismissible(value: boolean) {
    this.#el.dismissible = value;
  }
  get dismissible(): UndAlertElement['dismissible'] {
    return this.#el.dismissible;
  }

  /** Accessible name of the dismiss button (localise it). */
  @Input()
  set dismissLabel(value: UndAlertElement['dismissLabel']) {
    this.#el.dismissLabel = value;
  }
  get dismissLabel(): UndAlertElement['dismissLabel'] {
    return this.#el.dismissLabel;
  }

  /** Before the alert hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible. */
  @Output() readonly undDismiss = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-dismiss', (event) =>
      zone.run(() => this.undDismiss.emit(event as CustomEvent<unknown>)),
    );
  }
}
