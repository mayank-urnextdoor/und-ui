// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/button-group.js';
import type { UndButtonGroup as UndButtonGroupElement } from '@und-ui/core';

/** Groups related buttons visually and as a named group. */
@Component({
  selector: 'und-button-group',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndButtonGroup {
  readonly #el: UndButtonGroupElement = inject<ElementRef<UndButtonGroupElement>>(ElementRef).nativeElement;

  /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
  @Input()
  set label(value: UndButtonGroupElement['label']) {
    this.#el.label = value;
  }
  get label(): UndButtonGroupElement['label'] {
    return this.#el.label;
  }

  /** `attached` joins the buttons into one strip; `separated` spaces them. */
  @Input()
  set variant(value: UndButtonGroupElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndButtonGroupElement['variant'] {
    return this.#el.variant;
  }

  /** Direction the buttons are laid out in. */
  @Input()
  set orientation(value: UndButtonGroupElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndButtonGroupElement['orientation'] {
    return this.#el.orientation;
  }

  /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
  @Input()
  set elevation(value: UndButtonGroupElement['elevation']) {
    this.#el.elevation = value;
  }
  get elevation(): UndButtonGroupElement['elevation'] {
    return this.#el.elevation;
  }
}
