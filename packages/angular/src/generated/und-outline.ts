// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/outline.js';
import type { UndOutline as UndOutlineElement } from '@und-ui/core';

/** A table of contents that tracks the section being read. */
@Component({
  selector: 'und-outline',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndOutline {
  readonly #el: UndOutlineElement = inject<ElementRef<UndOutlineElement>>(ElementRef).nativeElement;

  /** Accessible name of the navigation landmark (localise it). */
  @Input()
  set label(value: UndOutlineElement['label']) {
    this.#el.label = value;
  }
  get label(): UndOutlineElement['label'] {
    return this.#el.label;
  }

  /** Visible title above the list. Empty hides it (the landmark keeps `label`). */
  @Input()
  set heading(value: UndOutlineElement['heading']) {
    this.#el.heading = value;
  }
  get heading(): UndOutlineElement['heading'] {
    return this.#el.heading;
  }

  /** CSS selector of the container whose headings are listed, resolved in the tree that holds this element. Ignored when `items` or `targetElement` is set. */
  @Input()
  set target(value: UndOutlineElement['target']) {
    this.#el.target = value;
  }
  get target(): UndOutlineElement['target'] {
    return this.#el.target;
  }

  /** Shallowest heading level to list (default 2, so `h1` page titles are skipped). */
  @Input()
  set minLevel(value: UndOutlineElement['minLevel']) {
    this.#el.minLevel = value;
  }
  get minLevel(): UndOutlineElement['minLevel'] {
    return this.#el.minLevel;
  }

  /** Deepest heading level to list. */
  @Input()
  set maxLevel(value: UndOutlineElement['maxLevel']) {
    this.#el.maxLevel = value;
  }
  get maxLevel(): UndOutlineElement['maxLevel'] {
    return this.#el.maxLevel;
  }

  /** `id` of the current section. Updated while reading; set it to override. */
  @Input()
  set current(value: UndOutlineElement['current']) {
    this.#el.current = value;
  }
  get current(): UndOutlineElement['current'] {
    return this.#el.current;
  }

  /** Entries to show instead of scanning headings. Property only. */
  @Input()
  set items(value: UndOutlineElement['items']) {
    this.#el.items = value;
  }
  get items(): UndOutlineElement['items'] {
    return this.#el.items;
  }

  /** The container to scan, as an element. Property only; wins over `target`. */
  @Input()
  set targetElement(value: UndOutlineElement['targetElement']) {
    this.#el.targetElement = value;
  }
  get targetElement(): UndOutlineElement['targetElement'] {
    return this.#el.targetElement;
  }

  /** Row spacing: `default` or `compact` (half the block padding), as in Astryx. */
  @Input()
  set density(value: UndOutlineElement['density']) {
    this.#el.density = value;
  }
  get density(): UndOutlineElement['density'] {
    return this.#el.density;
  }

  /** The current section changed while reading or after choosing an entry. */
  @Output() readonly undCurrentChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-current-change', (event) =>
      zone.run(() => this.undCurrentChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
