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

  /** Corner radius: `none`/`0` square, `1` 4px, `2` 8px, `3`/`4` 12px (the default), `rounded` a pill. A circle stays round. */
  @Input()
  set radius(value: UndSkeletonElement['radius']) {
    this.#el.radius = value;
  }
  get radius(): UndSkeletonElement['radius'] {
    return this.#el.radius;
  }

  /** Animation: `pulse` (a stepped fade), `shimmer` (a moving highlight) or `none`. */
  @Input()
  set effect(value: UndSkeletonElement['effect']) {
    this.#el.effect = value;
  }
  get effect(): UndSkeletonElement['effect'] {
    return this.#el.effect;
  }

  /** Position in a group of skeletons; each step delays the fade by 100ms so the group fades in a wave. */
  @Input()
  set index(value: UndSkeletonElement['index']) {
    this.#el.index = value;
  }
  get index(): UndSkeletonElement['index'] {
    return this.#el.index;
  }
}
