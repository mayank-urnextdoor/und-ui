// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/toaster.js';
import type { UndToaster as UndToasterElement } from '@und-ui/core';

/** The region that shows toast notifications. */
@Component({
  selector: 'und-toaster',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndToaster {
  readonly #el: UndToasterElement = inject<ElementRef<UndToasterElement>>(ElementRef).nativeElement;

  /** Corner or edge of the viewport where toasts appear. */
  @Input()
  set placement(value: UndToasterElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndToasterElement['placement'] {
    return this.#el.placement;
  }

  /** Accessible name of the region. */
  @Input()
  set label(value: UndToasterElement['label']) {
    this.#el.label = value;
  }
  get label(): UndToasterElement['label'] {
    return this.#el.label;
  }

  /** Key (with optional `Alt+`, `Ctrl+`, `Shift+`, `Meta+`) that moves focus to the newest toast. Set it to an empty string to turn it off. */
  @Input()
  set hotkey(value: UndToasterElement['hotkey']) {
    this.#el.hotkey = value;
  }
  get hotkey(): UndToasterElement['hotkey'] {
    return this.#el.hotkey;
  }
}
