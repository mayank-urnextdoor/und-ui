// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/skeleton.js';
import type { UndSkeleton as UndSkeletonElement } from '@und-ui/core';

/** Placeholder shapes for loading content. */
@Component({
  selector: 'und-skeleton',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSkeleton {
  readonly #el: UndSkeletonElement = inject<ElementRef<UndSkeletonElement>>(ElementRef).nativeElement;

  /** Placeholder shape. */
  @Input()
  set shape(value: UndSkeletonElement['shape']) {
    this.#el.shape = value;
  }
  get shape(): UndSkeletonElement['shape'] {
    return this.#el.shape;
  }

  /** Number of text lines (`text` shape). The last of several lines is shorter. */
  @Input()
  set lines(value: UndSkeletonElement['lines']) {
    this.#el.lines = value;
  }
  get lines(): UndSkeletonElement['lines'] {
    return this.#el.lines;
  }
}
