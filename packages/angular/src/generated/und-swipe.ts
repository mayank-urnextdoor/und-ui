// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/swipe.js';
import type { UndSwipe as UndSwipeElement } from '@und-ui/core';

/** A row that uncovers actions when swiped sideways. */
@Component({
  selector: 'und-swipe',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSwipe {
  readonly #el: UndSwipeElement = inject<ElementRef<UndSwipeElement>>(ElementRef).nativeElement;

  /** What a swipe does: `reveal` rests the row open with every action a real button; `commit` runs the outermost action when the swipe goes far enough. */
  @Input()
  set behavior(value: UndSwipeElement['behavior']) {
    this.#el.behavior = value;
  }
  get behavior(): UndSwipeElement['behavior'] {
    return this.#el.behavior;
  }

  /** The side currently open (`leading` or `trailing`), if any. Set it to open a side from code, or remove it to close. */
  @Input()
  set open(value: UndSwipeElement['open']) {
    this.#el.open = value;
  }
  get open(): UndSwipeElement['open'] {
    return this.#el.open;
  }

  /** Turns the gesture off. The actions stay in the DOM. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSwipeElement['disabled'] {
    return this.#el.disabled;
  }

  /** The open side changed. */
  @Output() readonly undSwipeChange = new EventEmitter<CustomEvent<unknown>>();
  /** An action was activated. */
  @Output() readonly undSwipeAction = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-swipe-change', (event) =>
      zone.run(() => this.undSwipeChange.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-swipe-action', (event) =>
      zone.run(() => this.undSwipeAction.emit(event as CustomEvent<unknown>)),
    );
  }
}
