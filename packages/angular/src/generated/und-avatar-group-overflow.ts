// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/avatar-group-overflow.js';
import type { UndAvatarGroupOverflow as UndAvatarGroupOverflowElement } from '@und-ui/core';

/** The "+N" overflow counter of an avatar group. */
@Component({
  selector: 'und-avatar-group-overflow',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndAvatarGroupOverflow {
  readonly #el: UndAvatarGroupOverflowElement = inject<ElementRef<UndAvatarGroupOverflowElement>>(ElementRef).nativeElement;

  /** Number of people the group does not show. */
  @Input()
  set count(value: UndAvatarGroupOverflowElement['count']) {
    this.#el.count = value;
  }
  get count(): UndAvatarGroupOverflowElement['count'] {
    return this.#el.count;
  }

  /** Accessible name; `{count}` is replaced by the count (default `{count} more`). Localize it. */
  @Input()
  set label(value: UndAvatarGroupOverflowElement['label']) {
    this.#el.label = value;
  }
  get label(): UndAvatarGroupOverflowElement['label'] {
    return this.#el.label;
  }

  /** Renders the counter as a button (listen for `click`). */
  @Input({ transform: booleanAttribute })
  set interactive(value: boolean) {
    this.#el.interactive = value;
  }
  get interactive(): UndAvatarGroupOverflowElement['interactive'] {
    return this.#el.interactive;
  }
}
