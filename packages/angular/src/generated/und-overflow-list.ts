// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/overflow-list.js';
import type { UndOverflowList as UndOverflowListElement } from '@und-ui/core';

/** A row of items with a "+N more" panel for what does not fit. */
@Component({
  selector: 'und-overflow-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndOverflowList {
  readonly #el: UndOverflowListElement = inject<ElementRef<UndOverflowListElement>>(ElementRef).nativeElement;

  /** Wrap items across up to this many rows before collapsing the rest (rows of equal height). 1 keeps one line. */
  @Input()
  set maxRows(value: UndOverflowListElement['maxRows']) {
    this.#el.maxRows = value;
  }
  get maxRows(): UndOverflowListElement['maxRows'] {
    return this.#el.maxRows;
  }

  /** Show at most this many items even when more fit; the rest collapse. */
  @Input()
  set maxVisible(value: UndOverflowListElement['maxVisible']) {
    this.#el.maxVisible = value;
  }
  get maxVisible(): UndOverflowListElement['maxVisible'] {
    return this.#el.maxVisible;
  }

  /** Which end items collapse from: `end` (default) or `start` (the button then comes first). */
  @Input()
  set collapseFrom(value: UndOverflowListElement['collapseFrom']) {
    this.#el.collapseFrom = value;
  }
  get collapseFrom(): UndOverflowListElement['collapseFrom'] {
    return this.#el.collapseFrom;
  }

  /** How the button reads: `more` ("+N more", default), `count` (a "+N" chip, for tags) or `menu` ("+N" and a chevron, for toolbars). The accessible name always includes `more-label`. */
  @Input()
  set indicator(value: UndOverflowListElement['indicator']) {
    this.#el.indicator = value;
  }
  get indicator(): UndOverflowListElement['indicator'] {
    return this.#el.indicator;
  }

  /** The word after the count on the button ("+3 more"). Localise it; the number is formatted for the page language. */
  @Input()
  set moreLabel(value: UndOverflowListElement['moreLabel']) {
    this.#el.moreLabel = value;
  }
  get moreLabel(): UndOverflowListElement['moreLabel'] {
    return this.#el.moreLabel;
  }

  /** Whether the panel of collapsed items is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndOverflowListElement['open'] {
    return this.#el.open;
  }

  /** The number of collapsed items changed. */
  @Output() readonly undOverflowChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-overflow-change', (event) =>
      zone.run(() => this.undOverflowChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
