// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/toolbar.js';
import type { UndToolbar as UndToolbarElement } from '@und-ui/core';

/** A single tab stop with arrow-key navigation across its controls. */
@Component({
  selector: 'und-toolbar',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndToolbar {
  readonly #el: UndToolbarElement = inject<ElementRef<UndToolbarElement>>(ElementRef).nativeElement;

  /** Accessible name of the toolbar (`aria-label`). Required when a page has more than one toolbar. */
  @Input()
  set label(value: UndToolbarElement['label']) {
    this.#el.label = value;
  }
  get label(): UndToolbarElement['label'] {
    return this.#el.label;
  }

  /** Layout and arrow-key axis. */
  @Input()
  set orientation(value: UndToolbarElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndToolbarElement['orientation'] {
    return this.#el.orientation;
  }
}
