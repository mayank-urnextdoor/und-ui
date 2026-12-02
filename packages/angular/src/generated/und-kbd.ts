// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/kbd.js';
import type { UndKbd as UndKbdElement } from '@und-ui/core';

/** A keyboard key. */
@Component({
  selector: 'und-kbd',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndKbd {
  readonly #el: UndKbdElement = inject<ElementRef<UndKbdElement>>(ElementRef).nativeElement;

}
