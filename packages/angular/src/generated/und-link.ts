// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/link.js';
import type { UndLink as UndLinkElement } from '@und-ui/core';

/** Navigates to another page or resource. */
@Component({
  selector: 'und-link',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndLink {
  readonly #el: UndLinkElement = inject<ElementRef<UndLinkElement>>(ElementRef).nativeElement;

  /** Destination URL. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  @Input()
  set href(value: UndLinkElement['href']) {
    this.#el.href = value;
  }
  get href(): UndLinkElement['href'] {
    return this.#el.href;
  }

  /** Browsing context. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`; `_blank` also adds an icon and a "(opens in new tab)" note for assistive technology. */
  @Input()
  set target(value: UndLinkElement['target']) {
    this.#el.target = value;
  }
  get target(): UndLinkElement['target'] {
    return this.#el.target;
  }

  /** Link relationship tokens. */
  @Input()
  set rel(value: UndLinkElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndLinkElement['rel'] {
    return this.#el.rel;
  }

  /** Downloads the resource, optionally under this file name. */
  @Input()
  set download(value: UndLinkElement['download']) {
    this.#el.download = value;
  }
  get download(): UndLinkElement['download'] {
    return this.#el.download;
  }

  /** `inline` sits in running text and is always underlined; `standalone` is a link on its own line (underline on hover); `subtle` takes the surrounding text color. */
  @Input()
  set variant(value: UndLinkElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndLinkElement['variant'] {
    return this.#el.variant;
  }

  /** Overrides the variant's underline. Inline links in body text should stay underlined (WCAG 1.4.1). */
  @Input()
  set underline(value: UndLinkElement['underline']) {
    this.#el.underline = value;
  }
  get underline(): UndLinkElement['underline'] {
    return this.#el.underline;
  }

  /** Text appended for assistive technology when `target="_blank"`. Localize it. */
  @Input()
  set newTabLabel(value: UndLinkElement['newTabLabel']) {
    this.#el.newTabLabel = value;
  }
  get newTabLabel(): UndLinkElement['newTabLabel'] {
    return this.#el.newTabLabel;
  }
}
