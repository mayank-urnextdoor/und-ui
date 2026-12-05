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

  /** A whole shortcut, keys joined by `+` (`mod+k`, `shift+plus`, `esc`). Special keys: mod (Command on Apple, Ctrl elsewhere), ctrl, alt, shift, meta, enter, backspace, escape, tab, up, down, left, right, plus. */
  @Input()
  set keys(value: UndKbdElement['keys']) {
    this.#el.keys = value;
  }
  get keys(): UndKbdElement['keys'] {
    return this.#el.keys;
  }
}
