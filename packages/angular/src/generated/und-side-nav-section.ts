// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/side-nav-section.js';
import type { UndSideNavSection as UndSideNavSectionElement } from '@und-ui/core';

/** A collapsible group of nav items. */
@Component({
  selector: 'und-side-nav-section',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSideNavSection {
  readonly #el: UndSideNavSectionElement = inject<ElementRef<UndSideNavSectionElement>>(ElementRef).nativeElement;

  /** The text of the section button. */
  @Input()
  set label(value: UndSideNavSectionElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSideNavSectionElement['label'] {
    return this.#el.label;
  }

  /** Whether the nested items are shown. */
  @Input({ transform: booleanAttribute })
  set expanded(value: boolean) {
    this.#el.expanded = value;
  }
  get expanded(): UndSideNavSectionElement['expanded'] {
    return this.#el.expanded;
  }

  /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
  @Input({ transform: booleanAttribute })
  set rail(value: boolean) {
    this.#el.rail = value;
  }
  get rail(): UndSideNavSectionElement['rail'] {
    return this.#el.rail;
  }

  /** The user opened or closed the section. */
  @Output() readonly undToggle = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-toggle', (event) =>
      zone.run(() => this.undToggle.emit(event as CustomEvent<unknown>)),
    );
  }
}
