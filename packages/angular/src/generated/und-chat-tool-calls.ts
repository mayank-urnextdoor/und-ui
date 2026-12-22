// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/chat-tool-calls.js';
import type { UndChatToolCalls as UndChatToolCallsElement } from '@und-ui/core';

/** Collapsible rows of agent tool calls with status, target and stats. */
@Component({
  selector: 'und-chat-tool-calls',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatToolCalls {
  readonly #el: UndChatToolCallsElement = inject<ElementRef<UndChatToolCallsElement>>(ElementRef).nativeElement;

  /** The calls, oldest first (property, or JSON in the `calls` attribute). */
  @Input()
  set calls(value: UndChatToolCallsElement['calls']) {
    this.#el.calls = value;
  }
  get calls(): UndChatToolCallsElement['calls'] {
    return this.#el.calls;
  }

  /** Group header text (default "{count} tool calls"). */
  @Input()
  set label(value: UndChatToolCallsElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChatToolCallsElement['label'] {
    return this.#el.label;
  }

  /** The group starts (or is) expanded. */
  @Input({ transform: booleanAttribute })
  set expanded(value: boolean) {
    this.#el.expanded = value;
  }
  get expanded(): UndChatToolCallsElement['expanded'] {
    return this.#el.expanded;
  }

  /** Overrides for the built-in English strings. */
  @Input()
  set strings(value: UndChatToolCallsElement['strings']) {
    this.#el.strings = value;
  }
  get strings(): UndChatToolCallsElement['strings'] {
    return this.#el.strings;
  }

  /** The group was expanded or collapsed. */
  @Output() readonly undToggle = new EventEmitter<CustomEvent<{ expanded: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-toggle', (event) =>
      zone.run(() => this.undToggle.emit(event as CustomEvent<{ expanded: boolean }>)),
    );
  }
}
