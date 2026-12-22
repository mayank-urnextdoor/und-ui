// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/toggle-button.js';
import type { UndToggleButton as UndToggleButtonElement } from '@und-ui/core';

/** A button with a pressed state. */
@Component({
  selector: 'und-toggle-button',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndToggleButton {
  readonly #el: UndToggleButtonElement = inject<ElementRef<UndToggleButtonElement>>(ElementRef).nativeElement;

  /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
  @Input({ transform: booleanAttribute })
  set toggle(value: boolean) {
    this.#el.toggle = value;
  }
  get toggle(): UndToggleButtonElement['toggle'] {
    return this.#el.toggle;
  }

  /** Visual style. */
  @Input()
  set variant(value: UndToggleButtonElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndToggleButtonElement['variant'] {
    return this.#el.variant;
  }

  /** Color intent. */
  @Input()
  set tone(value: UndToggleButtonElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndToggleButtonElement['tone'] {
    return this.#el.tone;
  }

  /** Size of the button. */
  @Input()
  set size(value: UndToggleButtonElement['size']) {
    this.#el.size = value;
  }
  get size(): UndToggleButtonElement['size'] {
    return this.#el.size;
  }

  /** Behaviour inside a form, as on a native button. Ignored in link mode. */
  @Input()
  set type(value: UndToggleButtonElement['type']) {
    this.#el.type = value;
  }
  get type(): UndToggleButtonElement['type'] {
    return this.#el.type;
  }

  /** Disables the button. It is removed from the tab order, as natively. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndToggleButtonElement['disabled'] {
    return this.#el.disabled;
  }

  /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
  @Input({ transform: booleanAttribute })
  set disabledFocusable(value: boolean) {
    this.#el.disabledFocusable = value;
  }
  get disabledFocusable(): UndToggleButtonElement['disabledFocusable'] {
    return this.#el.disabledFocusable;
  }

  /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
  @Input({ transform: booleanAttribute })
  set loading(value: boolean) {
    this.#el.loading = value;
  }
  get loading(): UndToggleButtonElement['loading'] {
    return this.#el.loading;
  }

  /** Text announced through a polite live region when `loading` turns on. */
  @Input()
  set loadingLabel(value: UndToggleButtonElement['loadingLabel']) {
    this.#el.loadingLabel = value;
  }
  get loadingLabel(): UndToggleButtonElement['loadingLabel'] {
    return this.#el.loadingLabel;
  }

  /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
  @Input()
  set label(value: UndToggleButtonElement['label']) {
    this.#el.label = value;
  }
  get label(): UndToggleButtonElement['label'] {
    return this.#el.label;
  }

  /** Name submitted with the form data when this button submits the form. */
  @Input()
  set name(value: UndToggleButtonElement['name']) {
    this.#el.name = value;
  }
  get name(): UndToggleButtonElement['name'] {
    return this.#el.name;
  }

  /** Value submitted with `name` when this button submits the form. */
  @Input()
  set value(value: UndToggleButtonElement['value']) {
    this.#el.value = value;
  }
  get value(): UndToggleButtonElement['value'] {
    return this.#el.value;
  }

  /** Stretches the button to the inline size of its container. */
  @Input({ transform: booleanAttribute })
  set fullWidth(value: boolean) {
    this.#el.fullWidth = value;
  }
  get fullWidth(): UndToggleButtonElement['fullWidth'] {
    return this.#el.fullWidth;
  }

  /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
  @Input()
  set elevation(value: UndToggleButtonElement['elevation']) {
    this.#el.elevation = value;
  }
  get elevation(): UndToggleButtonElement['elevation'] {
    return this.#el.elevation;
  }

  /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
  @Input({ transform: booleanAttribute })
  set iconOnly(value: boolean) {
    this.#el.iconOnly = value;
  }
  get iconOnly(): UndToggleButtonElement['iconOnly'] {
    return this.#el.iconOnly;
  }

  /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
  @Input({ transform: booleanAttribute })
  set pressed(value: boolean) {
    this.#el.pressed = value;
  }
  get pressed(): UndToggleButtonElement['pressed'] {
    return this.#el.pressed;
  }

  /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  @Input()
  set href(value: UndToggleButtonElement['href']) {
    this.#el.href = value;
  }
  get href(): UndToggleButtonElement['href'] {
    return this.#el.href;
  }

  /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  @Input()
  set target(value: UndToggleButtonElement['target']) {
    this.#el.target = value;
  }
  get target(): UndToggleButtonElement['target'] {
    return this.#el.target;
  }

  /** Link relationship (link mode). */
  @Input()
  set rel(value: UndToggleButtonElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndToggleButtonElement['rel'] {
    return this.#el.rel;
  }

  /** Downloads the linked resource, optionally under this file name (link mode). */
  @Input()
  set download(value: UndToggleButtonElement['download']) {
    this.#el.download = value;
  }
  get download(): UndToggleButtonElement['download'] {
    return this.#el.download;
  }

  /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
  @Input()
  set command(value: UndToggleButtonElement['command']) {
    this.#el.command = value;
  }
  get command(): UndToggleButtonElement['command'] {
    return this.#el.command;
  }

  /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
  @Input()
  set commandFor(value: UndToggleButtonElement['commandFor']) {
    this.#el.commandFor = value;
  }
  get commandFor(): UndToggleButtonElement['commandFor'] {
    return this.#el.commandFor;
  }

  /** About to change the pressed state. Cancelable. */
  @Output() readonly undPressedChange = new EventEmitter<CustomEvent<{ pressed: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-pressed-change', (event) =>
      zone.run(() => this.undPressedChange.emit(event as CustomEvent<{ pressed: boolean }>)),
    );
  }
}
