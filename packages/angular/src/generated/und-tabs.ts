// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/tabs.js';
import type { UndTabs as UndTabsElement } from '@und-ui/core';

/** Switches between panels of related content. */
@Component({
  selector: 'und-tabs',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTabs {
  readonly #el: UndTabsElement = inject<ElementRef<UndTabsElement>>(ElementRef).nativeElement;

  /** `nav`: a navigation landmark of buttons marked with `aria-current` (Astryx's default). `tabs`: the WAI-ARIA tabs pattern. Unset: `tabs` when the element has `und-tab-panel` children, otherwise `nav`. */
  @Input()
  set pattern(value: UndTabsElement['pattern']) {
    this.#el.pattern = value;
  }
  get pattern(): UndTabsElement['pattern'] {
    return this.#el.pattern;
  }

  /** `hug` (default) sizes tabs to their content; `fill` shares the width equally. */
  @Input()
  set layout(value: UndTabsElement['layout']) {
    this.#el.layout = value;
  }
  get layout(): UndTabsElement['layout'] {
    return this.#el.layout;
  }

  /** Tab size: `md` (default) or `lg`. */
  @Input()
  set size(value: UndTabsElement['size']) {
    this.#el.size = value;
  }
  get size(): UndTabsElement['size'] {
    return this.#el.size;
  }

  /** Value of the selected tab (its `value`, or its position). Defaults to the first enabled tab. */
  @Input()
  set value(value: UndTabsElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTabsElement['value'] {
    return this.#el.value;
  }

  /** Layout and arrow-key axis of the tab list. */
  @Input()
  set orientation(value: UndTabsElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndTabsElement['orientation'] {
    return this.#el.orientation;
  }

  /** `manual` (default) waits for Enter, Space or a click; `automatic` selects a tab as soon as it receives focus (the behaviour before 0.5). */
  @Input()
  set activation(value: UndTabsElement['activation']) {
    this.#el.activation = value;
  }
  get activation(): UndTabsElement['activation'] {
    return this.#el.activation;
  }

  /** Accessible name of the tab list. The `nav` pattern defaults to "Tabs". */
  @Input()
  set label(value: UndTabsElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTabsElement['label'] {
    return this.#el.label;
  }

  /** Draws a rail under a horizontal tab list (a vertical list always has one). */
  @Input({ transform: booleanAttribute })
  set divider(value: boolean) {
    this.#el.divider = value;
  }
  get divider(): UndTabsElement['divider'] {
    return this.#el.divider;
  }

  /** The user selected another tab. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
