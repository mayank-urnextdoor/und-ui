// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/code.js';
import type { UndCode as UndCodeElement } from '@und-ui/core';

/** Inline code. */
@Component({
  selector: 'und-code',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCode {
  readonly #el: UndCodeElement = inject<ElementRef<UndCodeElement>>(ElementRef).nativeElement;

}
