// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/avatar.js';
import type { UndAvatar as UndAvatarElement } from '@und-ui/core';

/** Picture, initials or icon for a person. */
@Component({
  selector: 'und-avatar',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndAvatar {
  readonly #el: UndAvatarElement = inject<ElementRef<UndAvatarElement>>(ElementRef).nativeElement;

  /** Image URL. Loaded lazily; on error the initials are shown. Only http(s), blob, `data:image/...` and relative URLs are loaded (see `setAllowedUrlSchemes()`). */
  @Input()
  set src(value: UndAvatarElement['src']) {
    this.#el.src = value;
  }
  get src(): UndAvatarElement['src'] {
    return this.#el.src;
  }

  /** Name of the person or entity: the accessible name and the source of the initials. */
  @Input()
  set name(value: UndAvatarElement['name']) {
    this.#el.name = value;
  }
  get name(): UndAvatarElement['name'] {
    return this.#el.name;
  }

  /** Size of the avatar: `xs` 20px, `sm` 24px, `md` 36px, `lg` 48px, `xl` 128px. */
  @Input()
  set size(value: UndAvatarElement['size']) {
    this.#el.size = value;
  }
  get size(): UndAvatarElement['size'] {
    return this.#el.size;
  }

  /** Corner style: `circle`, `rounded` (8px corners) or `square`. */
  @Input()
  set shape(value: UndAvatarElement['shape']) {
    this.#el.shape = value;
  }
  get shape(): UndAvatarElement['shape'] {
    return this.#el.shape;
  }

  /** Presence indicator. It is part of the accessible name, and each status has its own look besides colour (offline is a hollow ring, busy a minus bar). */
  @Input()
  set status(value: UndAvatarElement['status']) {
    this.#el.status = value;
  }
  get status(): UndAvatarElement['status'] {
    return this.#el.status;
  }

  /** Spoken text for `status` (defaults to the status value). Localize it. */
  @Input()
  set statusLabel(value: UndAvatarElement['statusLabel']) {
    this.#el.statusLabel = value;
  }
  get statusLabel(): UndAvatarElement['statusLabel'] {
    return this.#el.statusLabel;
  }

  /** Hides the avatar from assistive technology (it sits next to a visible name). */
  @Input({ transform: booleanAttribute })
  set decorative(value: boolean) {
    this.#el.decorative = value;
  }
  get decorative(): UndAvatarElement['decorative'] {
    return this.#el.decorative;
  }

  /** Image tried when `src` fails to load; the initials show when it fails too. */
  @Input()
  set fallbackSrc(value: UndAvatarElement['fallbackSrc']) {
    this.#el.fallbackSrc = value;
  }
  get fallbackSrc(): UndAvatarElement['fallbackSrc'] {
    return this.#el.fallbackSrc;
  }

  /** Makes the avatar a link to this URL (named by `name`). */
  @Input()
  set href(value: UndAvatarElement['href']) {
    this.#el.href = value;
  }
  get href(): UndAvatarElement['href'] {
    return this.#el.href;
  }

  /** Link target (with `href`). A new-context target adds `noopener noreferrer`. */
  @Input()
  set target(value: UndAvatarElement['target']) {
    this.#el.target = value;
  }
  get target(): UndAvatarElement['target'] {
    return this.#el.target;
  }

  /** Link `rel` (with `href`). */
  @Input()
  set rel(value: UndAvatarElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndAvatarElement['rel'] {
    return this.#el.rel;
  }

  /** Makes the avatar a button (named by `name`); listen for `click`. */
  @Input({ transform: booleanAttribute })
  set interactive(value: boolean) {
    this.#el.interactive = value;
  }
  get interactive(): UndAvatarElement['interactive'] {
    return this.#el.interactive;
  }

  /** Tooltip on hover and keyboard focus: the name when the attribute is present and empty, otherwise its text. Omit it for no tooltip. */
  @Input()
  set tooltip(value: UndAvatarElement['tooltip']) {
    this.#el.tooltip = value;
  }
  get tooltip(): UndAvatarElement['tooltip'] {
    return this.#el.tooltip;
  }

  /** Image loading strategy. */
  @Input()
  set loading(value: UndAvatarElement['loading']) {
    this.#el.loading = value;
  }
  get loading(): UndAvatarElement['loading'] {
    return this.#el.loading;
  }

  /** Referrer policy for the image request. */
  @Input()
  set referrerPolicy(value: UndAvatarElement['referrerPolicy']) {
    this.#el.referrerPolicy = value;
  }
  get referrerPolicy(): UndAvatarElement['referrerPolicy'] {
    return this.#el.referrerPolicy;
  }

  @Input({ transform: booleanAttribute })
  set drawInitials(value: boolean) {
    this.#el.drawInitials = value;
  }
  get drawInitials(): UndAvatarElement['drawInitials'] {
    return this.#el.drawInitials;
  }
}
