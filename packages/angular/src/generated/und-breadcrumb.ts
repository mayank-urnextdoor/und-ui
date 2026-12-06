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

  /** Glyph between the steps: `slash` (default) or `chevron`. */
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
