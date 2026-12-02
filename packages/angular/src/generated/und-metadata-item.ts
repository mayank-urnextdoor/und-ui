// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/metadata-item.js';
import type { UndMetadataItem as UndMetadataItemElement } from '@und-ui/core';

/** A label and value pair of an und-metadata-list. */
@Component({
  selector: 'und-metadata-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMetadataItem {
  readonly #el: UndMetadataItemElement = inject<ElementRef<UndMetadataItemElement>>(ElementRef).nativeElement;

  /** The term (plain text). */
  @Input()
  set label(value: UndMetadataItemElement['label']) {
    this.#el.label = value;
  }
  get label(): UndMetadataItemElement['label'] {
    return this.#el.label;
  }
}
