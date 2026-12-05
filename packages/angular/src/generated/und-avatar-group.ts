// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/avatar-group.js';
import type { UndAvatarGroup as UndAvatarGroupElement } from '@und-ui/core';

/** Overlapping avatars with an overflow counter. */
@Component({
  selector: 'und-avatar-group',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndAvatarGroup {
  readonly #el: UndAvatarGroupElement = inject<ElementRef<UndAvatarGroupElement>>(ElementRef).nativeElement;

  /** Accessible name of the group, such as "Project members". */
  @Input()
  set label(value: UndAvatarGroupElement['label']) {
    this.#el.label = value;
  }
  get label(): UndAvatarGroupElement['label'] {
    return this.#el.label;
  }

  /** Maximum number of avatars shown before the "+N" counter. */
  @Input()
  set max(value: UndAvatarGroupElement['max']) {
    this.#el.max = value;
  }
  get max(): UndAvatarGroupElement['max'] {
    return this.#el.max;
  }

  /** Size of the overlap and of the "+N" counter; match it to the avatars. */
  @Input()
  set size(value: UndAvatarGroupElement['size']) {
    this.#el.size = value;
  }
  get size(): UndAvatarGroupElement['size'] {
    return this.#el.size;
  }

  /** Corner style of the rings and the "+N" counter; match it to the avatars. */
  @Input()
  set shape(value: UndAvatarGroupElement['shape']) {
    this.#el.shape = value;
  }
  get shape(): UndAvatarGroupElement['shape'] {
    return this.#el.shape;
  }

  /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
  @Input()
  set moreLabel(value: UndAvatarGroupElement['moreLabel']) {
    this.#el.moreLabel = value;
  }
  get moreLabel(): UndAvatarGroupElement['moreLabel'] {
    return this.#el.moreLabel;
  }
}
