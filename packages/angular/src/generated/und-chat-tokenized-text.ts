// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/chat-tokenized-text.js';
import type { UndChatTokenizedText as UndChatTokenizedTextElement } from '@und-ui/core';

/** Plain text with inline token badges. */
@Component({
  selector: 'und-chat-tokenized-text',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatTokenizedText {
  readonly #el: UndChatTokenizedTextElement = inject<ElementRef<UndChatTokenizedTextElement>>(ElementRef).nativeElement;

  /** Runs of text to draw as badges (property, or JSON in the `tokens` attribute). */
  @Input()
  set tokens(value: UndChatTokenizedTextElement['tokens']) {
    this.#el.tokens = value;
  }
  get tokens(): UndChatTokenizedTextElement['tokens'] {
    return this.#el.tokens;
  }
}
