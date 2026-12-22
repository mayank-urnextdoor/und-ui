// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/chat-system-message.js';
import type { UndChatSystemMessage as UndChatSystemMessageElement } from '@und-ui/core';

/** A centred system notice or date divider in a chat. */
@Component({
  selector: 'und-chat-system-message',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatSystemMessage {
  readonly #el: UndChatSystemMessageElement = inject<ElementRef<UndChatSystemMessageElement>>(ElementRef).nativeElement;

  /** `default` or `divider`. */
  @Input()
  set variant(value: UndChatSystemMessageElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndChatSystemMessageElement['variant'] {
    return this.#el.variant;
  }
}
