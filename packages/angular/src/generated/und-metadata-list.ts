// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/metadata-list.js';
import type { UndMetadataList as UndMetadataListElement } from '@und-ui/core';

/** Label and value pairs as a description list. */
@Component({
  selector: 'und-metadata-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMetadataList {
  readonly #el: UndMetadataListElement = inject<ElementRef<UndMetadataListElement>>(ElementRef).nativeElement;

  /** Label column placement: `stacked` puts the label above the value, `inline` puts it beside the value. */
  @Input()
  set layout(value: UndMetadataListElement['layout']) {
    this.#el.layout = value;
  }
  get layout(): UndMetadataListElement['layout'] {
    return this.#el.layout;
  }

  /** Draws a rule between rows. */
  @Input({ transform: booleanAttribute })
  set divided(value: boolean) {
    this.#el.divided = value;
  }
  get divided(): UndMetadataListElement['divided'] {
    return this.#el.divided;
  }
}
