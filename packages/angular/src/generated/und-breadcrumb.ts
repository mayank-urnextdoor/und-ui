// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/breadcrumb.js';
import type { UndBreadcrumb as UndBreadcrumbElement } from '@und-ui/core';

/** Shows where the current page sits in the site hierarchy. */
@Component({
  selector: 'und-breadcrumb',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndBreadcrumb {
  readonly #el: UndBreadcrumbElement = inject<ElementRef<UndBreadcrumbElement>>(ElementRef).nativeElement;

  /** Text size and tone: `default` or `supporting` (smaller, secondary). */
  @Input()
  set variant(value: UndBreadcrumbElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndBreadcrumbElement['variant'] {
    return this.#el.variant;
  }

  /** Glyph between the steps: `slash` (default), `chevron`, or any short text such as `→` or `·`. */
  @Input()
  set separator(value: UndBreadcrumbElement['separator']) {
    this.#el.separator = value;
  }
  get separator(): UndBreadcrumbElement['separator'] {
    return this.#el.separator;
  }

  /** Accessible name of the navigation landmark (localise it). */
  @Input()
  set label(value: UndBreadcrumbElement['label']) {
    this.#el.label = value;
  }
  get label(): UndBreadcrumbElement['label'] {
    return this.#el.label;
  }
}
