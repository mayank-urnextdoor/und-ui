// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/chat-layout.js';
import type { UndChatLayout as UndChatLayoutElement } from '@und-ui/core';

/** Scrolling conversation frame with stick-to-bottom, a jump button and a composer region. */
@Component({
  selector: 'und-chat-layout',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatLayout {
  readonly #el: UndChatLayoutElement = inject<ElementRef<UndChatLayoutElement>>(ElementRef).nativeElement;

  /** Accessible name of the message log. */
  @Input()
  set label(value: UndChatLayoutElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChatLayoutElement['label'] {
    return this.#el.label;
  }

  /** Size of the blur behind the composer: `compact`, `balanced` (default) or `spacious`. */
  @Input()
  set density(value: UndChatLayoutElement['density']) {
    this.#el.density = value;
  }
  get density(): UndChatLayoutElement['density'] {
    return this.#el.density;
  }

  /** Text of the jump button. */
  @Input()
  set jumpLabel(value: UndChatLayoutElement['jumpLabel']) {
    this.#el.jumpLabel = value;
  }
  get jumpLabel(): UndChatLayoutElement['jumpLabel'] {
    return this.#el.jumpLabel;
  }

  /** Text the jump button widens to when new content arrives below the fold. */
  @Input()
  set newLabel(value: UndChatLayoutElement['newLabel']) {
    this.#el.newLabel = value;
  }
  get newLabel(): UndChatLayoutElement['newLabel'] {
    return this.#el.newLabel;
  }

  /** Longest text announced when a streamed message completes (characters). */
  @Input()
  set announceMaxLength(value: UndChatLayoutElement['announceMaxLength']) {
    this.#el.announceMaxLength = value;
  }
  get announceMaxLength(): UndChatLayoutElement['announceMaxLength'] {
    return this.#el.announceMaxLength;
  }

  /** Turns off the completion announcement (for apps that announce themselves). */
  @Input({ transform: booleanAttribute })
  set noAnnounce(value: boolean) {
    this.#el.noAnnounce = value;
  }
  get noAnnounce(): UndChatLayoutElement['noAnnounce'] {
    return this.#el.noAnnounce;
  }

  /** The reader scrolled away from or back to the bottom. */
  @Output() readonly undScrollState = new EventEmitter<CustomEvent<{ pinned: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-scroll-state', (event) =>
      zone.run(() => this.undScrollState.emit(event as CustomEvent<{ pinned: boolean }>)),
    );
  }
}
