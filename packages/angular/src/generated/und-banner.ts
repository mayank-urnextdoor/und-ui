// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/banner.js';
import type { UndBanner as UndBannerElement } from '@und-ui/core';

/** A full-width, page-level message bar. */
@Component({
  selector: 'und-banner',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndBanner {
  readonly #el: UndBannerElement = inject<ElementRef<UndBannerElement>>(ElementRef).nativeElement;

  /** Color intent and default icon. */
  @Input()
  set tone(value: UndBannerElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndBannerElement['tone'] {
    return this.#el.tone;
  }

  /** Live region behaviour. `off` for a banner that is there on load; `polite` (role `status`) or `assertive` (role `alert`) for one that appears or changes later. A live banner is not also a region. */
  @Input()
  set live(value: UndBannerElement['live']) {
    this.#el.live = value;
  }
  get live(): UndBannerElement['live'] {
    return this.#el.live;
  }

  /** Shows a dismiss button; pressing it fires `und-dismiss` and hides the banner. */
  @Input({ transform: booleanAttribute })
  set dismissible(value: boolean) {
    this.#el.dismissible = value;
  }
  get dismissible(): UndBannerElement['dismissible'] {
    return this.#el.dismissible;
  }

  /** Keeps the banner at the top of its scroll container while scrolling. */
  @Input({ transform: booleanAttribute })
  set sticky(value: boolean) {
    this.#el.sticky = value;
  }
  get sticky(): UndBannerElement['sticky'] {
    return this.#el.sticky;
  }

  /** Makes the banner a named region (`role="region"`) so it is listed among the page landmarks. Leave it out for a short-lived banner. */
  @Input()
  set label(value: UndBannerElement['label']) {
    this.#el.label = value;
  }
  get label(): UndBannerElement['label'] {
    return this.#el.label;
  }

  /** Accessible name of the dismiss button (localise it). */
  @Input()
  set dismissLabel(value: UndBannerElement['dismissLabel']) {
    this.#el.dismissLabel = value;
  }
  get dismissLabel(): UndBannerElement['dismissLabel'] {
    return this.#el.dismissLabel;
  }

  /** A short heading above the message (use the `heading` slot for rich content). With a heading, the message is set smaller, as its description. */
  @Input()
  set heading(value: UndBannerElement['heading']) {
    this.#el.heading = value;
  }
  get heading(): UndBannerElement['heading'] {
    return this.#el.heading;
  }

  /** `section` (default): square, for the top of a page or section. `card`: rounded, for a banner inside the page flow. */
  @Input()
  set container(value: UndBannerElement['container']) {
    this.#el.container = value;
  }
  get container(): UndBannerElement['container'] {
    return this.#el.container;
  }

  /** Secondary text under the heading (the default slot adds to it). */
  @Input()
  set description(value: UndBannerElement['description']) {
    this.#el.description = value;
  }
  get description(): UndBannerElement['description'] {
    return this.#el.description;
  }

  /** Adds a chevron button that shows and hides the `content` slot. */
  @Input({ transform: booleanAttribute })
  set collapsible(value: boolean) {
    this.#el.collapsible = value;
  }
  get collapsible(): UndBannerElement['collapsible'] {
    return this.#el.collapsible;
  }

  /** Whether the `content` slot is shown when `collapsible` (it always shows otherwise). */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndBannerElement['open'] {
    return this.#el.open;
  }

  /** Accessible name of the expand and collapse button (localise it). */
  @Input()
  set expandLabel(value: UndBannerElement['expandLabel']) {
    this.#el.expandLabel = value;
  }
  get expandLabel(): UndBannerElement['expandLabel'] {
    return this.#el.expandLabel;
  }

  /** Shadow depth (`none`, `low`, `med`, `high`), for a floating banner. */
  @Input()
  set elevation(value: UndBannerElement['elevation']) {
    this.#el.elevation = value;
  }
  get elevation(): UndBannerElement['elevation'] {
    return this.#el.elevation;
  }

  /** The collapsible content was shown or hidden with the toggle. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();
  /** Before the banner hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible. */
  @Output() readonly undDismiss = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean }>)),
    );
    this.#el.addEventListener('und-dismiss', (event) =>
      zone.run(() => this.undDismiss.emit(event as CustomEvent<unknown>)),
    );
  }
}
