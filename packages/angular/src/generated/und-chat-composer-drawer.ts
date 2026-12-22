// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/chat-composer-drawer.js';
import type { UndChatComposerDrawer as UndChatComposerDrawerElement } from '@und-ui/core';

/** Collapsible panel tucked behind the top of a chat composer. */
@Component({
  selector: 'und-chat-composer-drawer',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatComposerDrawer {
  readonly #el: UndChatComposerDrawerElement = inject<ElementRef<UndChatComposerDrawerElement>>(ElementRef).nativeElement;

  /** Number of items; makes the drawer collapsible and shows in the summary. */
  @Input()
  set count(value: UndChatComposerDrawerElement['count']) {
    this.#el.count = value;
  }
  get count(): UndChatComposerDrawerElement['count'] {
    return this.#el.count;
  }

  /** What the items are ("Attachments"), for the summary and the handle's name. */
  @Input()
  set label(value: UndChatComposerDrawerElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChatComposerDrawerElement['label'] {
    return this.#el.label;
  }

  /** The drawer is collapsed to its summary. */
  @Input({ transform: booleanAttribute })
  set collapsed(value: boolean) {
    this.#el.collapsed = value;
  }
  get collapsed(): UndChatComposerDrawerElement['collapsed'] {
    return this.#el.collapsed;
  }

  /** The drawer was collapsed or expanded. */
  @Output() readonly undToggle = new EventEmitter<CustomEvent<{ collapsed: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-toggle', (event) =>
      zone.run(() => this.undToggle.emit(event as CustomEvent<{ collapsed: boolean }>)),
    );
  }
}
