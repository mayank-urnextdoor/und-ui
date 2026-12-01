// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/table.js';
import type { UndTable as UndTableElement } from '@und-ui/core';

/** A styled native table with responsive overflow and sortable headers. */
@Component({
  selector: 'und-table',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTable {
  readonly #el: UndTableElement = inject<ElementRef<UndTableElement>>(ElementRef).nativeElement;

  /** Accessible name of the scroll region. Defaults to the caption text. */
  @Input()
  set label(value: UndTableElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTableElement['label'] {
    return this.#el.label;
  }

  /** Cell spacing. */
  @Input()
  set density(value: UndTableElement['density']) {
    this.#el.density = value;
  }
  get density(): UndTableElement['density'] {
    return this.#el.density;
  }

  /** Shades every other body row. */
  @Input({ transform: booleanAttribute })
  set striped(value: boolean) {
    this.#el.striped = value;
  }
  get striped(): UndTableElement['striped'] {
    return this.#el.striped;
  }

  /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
  @Input({ transform: booleanAttribute })
  set stickyHeader(value: boolean) {
    this.#el.stickyHeader = value;
  }
  get stickyHeader(): UndTableElement['stickyHeader'] {
    return this.#el.stickyHeader;
  }

  /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
  @Input()
  set sortMessage(value: UndTableElement['sortMessage']) {
    this.#el.sortMessage = value;
  }
  get sortMessage(): UndTableElement['sortMessage'] {
    return this.#el.sortMessage;
  }

  /** Word used for `{direction}` when sorting ascending. */
  @Input()
  set ascendingLabel(value: UndTableElement['ascendingLabel']) {
    this.#el.ascendingLabel = value;
  }
  get ascendingLabel(): UndTableElement['ascendingLabel'] {
    return this.#el.ascendingLabel;
  }

  /** Word used for `{direction}` when sorting descending. */
  @Input()
  set descendingLabel(value: UndTableElement['descendingLabel']) {
    this.#el.descendingLabel = value;
  }
  get descendingLabel(): UndTableElement['descendingLabel'] {
    return this.#el.descendingLabel;
  }

  /** A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update. */
  @Output() readonly undSort = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-sort', (event) =>
      zone.run(() => this.undSort.emit(event as CustomEvent<unknown>)),
    );
  }
}
