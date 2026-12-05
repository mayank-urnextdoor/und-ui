// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/toast.js';
import type { UndToast as UndToastElement } from '@und-ui/core';

/** A brief notification. */
@Component({
  selector: 'und-toast',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndToast {
  readonly #el: UndToastElement = inject<ElementRef<UndToastElement>>(ElementRef).nativeElement;

  /** The title. */
  @Input()
  set label(value: UndToastElement['label']) {
    this.#el.label = value;
  }
  get label(): UndToastElement['label'] {
    return this.#el.label;
  }

  /** Color intent. */
  @Input()
  set tone(value: UndToastElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndToastElement['tone'] {
    return this.#el.tone;
  }

  /** Look of the card: `inverted` (default, dark on a light page; `danger` paints it in the danger color) or `surface` (a raised card with a stripe in the tone color). */
  @Input()
  set variant(value: UndToastElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndToastElement['variant'] {
    return this.#el.variant;
  }

  /** Time in ms before the toast dismisses itself; `0` keeps it until closed. Defaults to 5000, or 0 when the toast has an action. */
  @Input()
  set duration(value: UndToastElement['duration']) {
    this.#el.duration = value;
  }
  get duration(): UndToastElement['duration'] {
    return this.#el.duration;
  }

  /** `assertive` interrupts the screen reader; reserve it for errors. */
  @Input()
  set priority(value: UndToastElement['priority']) {
    this.#el.priority = value;
  }
  get priority(): UndToastElement['priority'] {
    return this.#el.priority;
  }

  /** Shows the close button (default). Set `dismissible="false"` to hide it; Escape and swipe still work. */
  @Input({ transform: booleanAttribute })
  set dismissible(value: boolean) {
    this.#el.dismissible = value;
  }
  get dismissible(): UndToastElement['dismissible'] {
    return this.#el.dismissible;
  }

  /** Accessible name of the close button. */
  @Input()
  set closeLabel(value: UndToastElement['closeLabel']) {
    this.#el.closeLabel = value;
  }
  get closeLabel(): UndToastElement['closeLabel'] {
    return this.#el.closeLabel;
  }

  /** The toast is closing (`timeout`, `close-button`, `escape`, `swipe` or `programmatic`). It is removed after its exit animation. */
  @Output() readonly undDismiss = new EventEmitter<CustomEvent<{ reason: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-dismiss', (event) =>
      zone.run(() => this.undDismiss.emit(event as CustomEvent<{ reason: string }>)),
    );
  }
}
