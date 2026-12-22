// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/info-tip.js';
import type { UndInfoTip as UndInfoTipElement } from '@und-ui/core';

/** An "i" button that opens a help popover. */
@Component({
  selector: 'und-info-tip',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndInfoTip {
  readonly #el: UndInfoTipElement = inject<ElementRef<UndInfoTipElement>>(ElementRef).nativeElement;

  /** Accessible name of the button and the popover (localise it). */
  @Input()
  set label(value: UndInfoTipElement['label']) {
    this.#el.label = value;
  }
  get label(): UndInfoTipElement['label'] {
    return this.#el.label;
  }

  /** Preferred side of the bubble relative to the button (default `top`). */
  @Input()
  set placement(value: UndInfoTipElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndInfoTipElement['placement'] {
    return this.#el.placement;
  }

  /** Icon size: `xsm` (12px), `sm` (16px, default), `md` (20px), `lg` (24px). The hit area stays at least 24px. */
  @Input()
  set size(value: UndInfoTipElement['size']) {
    this.#el.size = value;
  }
  get size(): UndInfoTipElement['size'] {
    return this.#el.size;
  }

  /** Whether the popover is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndInfoTipElement['open'] {
    return this.#el.open;
  }

  /** The popover is about to open or close (from `und-popover`). */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean; reason: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean; reason: string }>)),
    );
  }
}
