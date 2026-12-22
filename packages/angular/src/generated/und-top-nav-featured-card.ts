// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/top-nav-featured-card.js';
import type { UndTopNavFeaturedCard as UndTopNavFeaturedCardElement } from '@und-ui/core';

/** A featured card for a mega menu panel. */
@Component({
  selector: 'und-top-nav-featured-card',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTopNavFeaturedCard {
  readonly #el: UndTopNavFeaturedCardElement = inject<ElementRef<UndTopNavFeaturedCardElement>>(ElementRef).nativeElement;

  @Input()
  set heading(value: UndTopNavFeaturedCardElement['heading']) {
    this.#el.heading = value;
  }
  get heading(): UndTopNavFeaturedCardElement['heading'] {
    return this.#el.heading;
  }

  @Input()
  set description(value: UndTopNavFeaturedCardElement['description']) {
    this.#el.description = value;
  }
  get description(): UndTopNavFeaturedCardElement['description'] {
    return this.#el.description;
  }

  /** Image URL. */
  @Input()
  set image(value: UndTopNavFeaturedCardElement['image']) {
    this.#el.image = value;
  }
  get image(): UndTopNavFeaturedCardElement['image'] {
    return this.#el.image;
  }

  /** Alternative text of the image (empty for a decorative one). */
  @Input()
  set imageAlt(value: UndTopNavFeaturedCardElement['imageAlt']) {
    this.#el.imageAlt = value;
  }
  get imageAlt(): UndTopNavFeaturedCardElement['imageAlt'] {
    return this.#el.imageAlt;
  }

  /** Text of the link. */
  @Input()
  set linkLabel(value: UndTopNavFeaturedCardElement['linkLabel']) {
    this.#el.linkLabel = value;
  }
  get linkLabel(): UndTopNavFeaturedCardElement['linkLabel'] {
    return this.#el.linkLabel;
  }

  /** Target of the link. */
  @Input()
  set linkHref(value: UndTopNavFeaturedCardElement['linkHref']) {
    this.#el.linkHref = value;
  }
  get linkHref(): UndTopNavFeaturedCardElement['linkHref'] {
    return this.#el.linkHref;
  }
}
