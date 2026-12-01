// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/menu-separator.js';
import type { UndMenuSeparator as UndMenuSeparatorElement } from '@und-ui/core';

/** A divider between menu items. */
@Component({
  selector: 'und-menu-separator',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMenuSeparator {
  readonly #el: UndMenuSeparatorElement = inject<ElementRef<UndMenuSeparatorElement>>(ElementRef).nativeElement;

}
