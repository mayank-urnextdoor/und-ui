// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/accordion.js';
import type { UndAccordion as UndAccordionElement } from '@und-ui/core';

/** Stacked headers that show and hide sections of content. */
@Component({
  selector: 'und-accordion',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndAccordion {
  readonly #el: UndAccordionElement = inject<ElementRef<UndAccordionElement>>(ElementRef).nativeElement;

  /** `single` keeps at most one item open; `multiple` lets items open independently. */
  @Input()
  set type(value: UndAccordionElement['type']) {
    this.#el.type = value;
  }
  get type(): UndAccordionElement['type'] {
    return this.#el.type;
  }

  /** `divided` separates items with hairlines; `card` draws every item as its own card, 8px apart. */
  @Input()
  set variant(value: UndAccordionElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndAccordionElement['variant'] {
    return this.#el.variant;
  }

  /** Header spacing of divided rows: `compact` (4px), `balanced` (8px, the default) or `spacious` (12px), as Astryx CollapsibleGroup density. */
  @Input()
  set density(value: UndAccordionElement['density']) {
    this.#el.density = value;
  }
  get density(): UndAccordionElement['density'] {
    return this.#el.density;
  }
}
