// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/tab-menu.js';
import type { UndTabMenu as UndTabMenuElement } from '@und-ui/core';

/** Tab-styled links between pages. */
@Component({
  selector: 'und-tab-menu',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTabMenu {
  readonly #el: UndTabMenuElement = inject<ElementRef<UndTabMenuElement>>(ElementRef).nativeElement;

  /** Accessible name of the navigation landmark (localise it). */
  @Input()
  set label(value: UndTabMenuElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTabMenuElement['label'] {
    return this.#el.label;
  }

  /** Layout of the links. */
  @Input()
  set orientation(value: UndTabMenuElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndTabMenuElement['orientation'] {
    return this.#el.orientation;
  }

  /** Draws a rail under horizontal links (vertical links always have one). */
  @Input({ transform: booleanAttribute })
  set divider(value: boolean) {
    this.#el.divider = value;
  }
  get divider(): UndTabMenuElement['divider'] {
    return this.#el.divider;
  }
}
