// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/empty-state.js';
import type { UndEmptyState as UndEmptyStateElement } from '@und-ui/core';

/** An empty or zero-data placeholder with an icon, text and actions. */
@Component({
  selector: 'und-empty-state',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndEmptyState {
  readonly #el: UndEmptyStateElement = inject<ElementRef<UndEmptyStateElement>>(ElementRef).nativeElement;

  /** Heading text (use the `heading` slot for rich content). */
  @Input()
  set heading(value: UndEmptyStateElement['heading']) {
    this.#el.heading = value;
  }
  get heading(): UndEmptyStateElement['heading'] {
    return this.#el.heading;
  }

  /** Outline level of the heading, 1 to 6. */
  @Input()
  set headingLevel(value: UndEmptyStateElement['headingLevel']) {
    this.#el.headingLevel = value;
  }
  get headingLevel(): UndEmptyStateElement['headingLevel'] {
    return this.#el.headingLevel;
  }

  /** Tighter spacing and smaller text for a panel, a table cell or a popover; the actions stack. */
  @Input({ transform: booleanAttribute })
  set compact(value: boolean) {
    this.#el.compact = value;
  }
  get compact(): UndEmptyStateElement['compact'] {
    return this.#el.compact;
  }
}
