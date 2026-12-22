// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/chat-message-list.js';
import type { UndChatMessageList as UndChatMessageListElement } from '@und-ui/core';

/** A log of chat messages with density presets. */
@Component({
  selector: 'und-chat-message-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatMessageList {
  readonly #el: UndChatMessageListElement = inject<ElementRef<UndChatMessageListElement>>(ElementRef).nativeElement;

  /** Spacing preset for the list and every message in it. */
  @Input()
  set density(value: UndChatMessageListElement['density']) {
    this.#el.density = value;
  }
  get density(): UndChatMessageListElement['density'] {
    return this.#el.density;
  }

  /** Row gap override, a spacing step (`0`, `0.5`, `1` … `10`). */
  @Input()
  set gap(value: UndChatMessageListElement['gap']) {
    this.#el.gap = value;
  }
  get gap(): UndChatMessageListElement['gap'] {
    return this.#el.gap;
  }

  /** `bottom` (default) keeps a short conversation next to the composer; `top` starts it at the top. */
  @Input()
  set align(value: UndChatMessageListElement['align']) {
    this.#el.align = value;
  }
  get align(): UndChatMessageListElement['align'] {
    return this.#el.align;
  }

  /** A reply is streaming: the log reports `aria-busy`. */
  @Input({ transform: booleanAttribute })
  set streaming(value: boolean) {
    this.#el.streaming = value;
  }
  get streaming(): UndChatMessageListElement['streaming'] {
    return this.#el.streaming;
  }

  /** Accessible name of the log. */
  @Input()
  set label(value: UndChatMessageListElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChatMessageListElement['label'] {
    return this.#el.label;
  }
}
