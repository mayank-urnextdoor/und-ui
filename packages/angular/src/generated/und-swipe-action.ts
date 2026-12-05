// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/swipe-action.js';
import type { UndSwipeAction as UndSwipeActionElement } from '@und-ui/core';

/** An action revealed by swiping an `und-swipe` row. */
@Component({
  selector: 'und-swipe-action',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSwipeAction {
  readonly #el: UndSwipeActionElement = inject<ElementRef<UndSwipeActionElement>>(ElementRef).nativeElement;

  /** Color: `accent`, `neutral`, `danger`, `success` or `warning`. */
  @Input()
  set variant(value: UndSwipeActionElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndSwipeActionElement['variant'] {
    return this.#el.variant;
  }

  /** Disables the action. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSwipeActionElement['disabled'] {
    return this.#el.disabled;
  }

  /** Accessible name when the visible label is an icon only. */
  @Input()
  set label(value: UndSwipeActionElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSwipeActionElement['label'] {
    return this.#el.label;
  }
}
