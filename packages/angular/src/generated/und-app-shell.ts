// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/app-shell.js';
import type { UndAppShell as UndAppShellElement } from '@und-ui/core';

/** An app frame with header, side panel, main and footer landmarks. */
@Component({
  selector: 'und-app-shell',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndAppShell {
  readonly #el: UndAppShellElement = inject<ElementRef<UndAppShellElement>>(ElementRef).nativeElement;

  /** Whether the side panel is open on a narrow layout. Wide layouts always show it. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndAppShellElement['open'] {
    return this.#el.open;
  }

  /** Surface treatment: unset keeps the divided panel; `elevated` puts the panel on the page wash and raises the main area as a surface (rounded at its leading corner under a header bar on wide layouts). */
  @Input()
  set variant(value: UndAppShellElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndAppShellElement['variant'] {
    return this.#el.variant;
  }

  /** Role of the side panel: `navigation` (default) or `complementary`. */
  @Input()
  set panelRole(value: UndAppShellElement['panelRole']) {
    this.#el.panelRole = value;
  }
  get panelRole(): UndAppShellElement['panelRole'] {
    return this.#el.panelRole;
  }

  /** Accessible name of the side panel landmark. */
  @Input()
  set panelLabel(value: UndAppShellElement['panelLabel']) {
    this.#el.panelLabel = value;
  }
  get panelLabel(): UndAppShellElement['panelLabel'] {
    return this.#el.panelLabel;
  }

  /** Text of the skip link. */
  @Input()
  set skipLabel(value: UndAppShellElement['skipLabel']) {
    this.#el.skipLabel = value;
  }
  get skipLabel(): UndAppShellElement['skipLabel'] {
    return this.#el.skipLabel;
  }

  /** Text of the button that opens the panel on narrow layouts. */
  @Input()
  set toggleLabel(value: UndAppShellElement['toggleLabel']) {
    this.#el.toggleLabel = value;
  }
  get toggleLabel(): UndAppShellElement['toggleLabel'] {
    return this.#el.toggleLabel;
  }

  /** Narrow-layout presentation of the panel: `drawer` (default, as Astryx) opens it in a modal drawer from a hamburger in the top bar; `inline` keeps the earlier text toggle that shows it above the content. */
  @Input()
  set mobileNav(value: UndAppShellElement['mobileNav']) {
    this.#el.mobileNav = value;
  }
  get mobileNav(): UndAppShellElement['mobileNav'] {
    return this.#el.mobileNav;
  }

  /** The panel was opened or closed on a narrow layout. */
  @Output() readonly undPanelToggle = new EventEmitter<CustomEvent<{open: boolean}>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-panel-toggle', (event) =>
      zone.run(() => this.undPanelToggle.emit(event as CustomEvent<{open: boolean}>)),
    );
  }
}
