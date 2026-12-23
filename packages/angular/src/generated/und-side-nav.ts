// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/side-nav.js';
import type { UndSideNav as UndSideNavElement } from '@und-ui/core';

/** Vertical navigation with sections and a collapsible rail. */
@Component({
  selector: 'und-side-nav',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSideNav {
  readonly #el: UndSideNavElement = inject<ElementRef<UndSideNavElement>>(ElementRef).nativeElement;

  /** Set by `und-app-shell` while the nav is shown in its narrow-layout drawer: the nav fills the panel and its `title` heading moves to the drawer header. */
  @Input({ transform: booleanAttribute })
  set inDrawer(value: boolean) {
    this.#el.inDrawer = value;
  }
  get inDrawer(): UndSideNavElement['inDrawer'] {
    return this.#el.inDrawer;
  }

  /** Accessible name of the navigation landmark (localise it). */
  @Input()
  set label(value: UndSideNavElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSideNavElement['label'] {
    return this.#el.label;
  }

  /** Collapsed to an icon rail. */
  @Input({ transform: booleanAttribute })
  set collapsed(value: boolean) {
    this.#el.collapsed = value;
  }
  get collapsed(): UndSideNavElement['collapsed'] {
    return this.#el.collapsed;
  }

  /** Shows the button that collapses and expands the nav. */
  @Input({ transform: booleanAttribute })
  set collapsible(value: boolean) {
    this.#el.collapsible = value;
  }
  get collapsible(): UndSideNavElement['collapsible'] {
    return this.#el.collapsible;
  }

  /** Name of the collapse button while the nav is expanded. */
  @Input()
  set collapseLabel(value: UndSideNavElement['collapseLabel']) {
    this.#el.collapseLabel = value;
  }
  get collapseLabel(): UndSideNavElement['collapseLabel'] {
    return this.#el.collapseLabel;
  }

  /** Name of the collapse button while the nav is collapsed. */
  @Input()
  set expandLabel(value: UndSideNavElement['expandLabel']) {
    this.#el.expandLabel = value;
  }
  get expandLabel(): UndSideNavElement['expandLabel'] {
    return this.#el.expandLabel;
  }

  /** The user collapsed or expanded the nav. */
  @Output() readonly undCollapseChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-collapse-change', (event) =>
      zone.run(() => this.undCollapseChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
