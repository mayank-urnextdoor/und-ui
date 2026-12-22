// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/comment-pin.js';
import type { UndCommentPin as UndCommentPinElement } from '@und-ui/core';

/** A speech-bubble button that marks a comment thread. */
@Component({
  selector: 'und-comment-pin',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCommentPin {
  readonly #el: UndCommentPinElement = inject<ElementRef<UndCommentPinElement>>(ElementRef).nativeElement;

  /** Accessible name of the button and its tooltip ("Open comment from Maya Chen"). */
  @Input()
  set label(value: UndCommentPinElement['label']) {
    this.#el.label = value;
  }
  get label(): UndCommentPinElement['label'] {
    return this.#el.label;
  }

  /** Pin height: `sm` 28px (default), `md` 32px, `lg` 36px. */
  @Input()
  set size(value: UndCommentPinElement['size']) {
    this.#el.size = value;
  }
  get size(): UndCommentPinElement['size'] {
    return this.#el.size;
  }

  /** Threads this pin stands for; above one, the grouped look with the total. */
  @Input()
  set threadCount(value: UndCommentPinElement['threadCount']) {
    this.#el.threadCount = value;
  }
  get threadCount(): UndCommentPinElement['threadCount'] {
    return this.#el.threadCount;
  }

  /** Threads with unread activity; above zero, an accent dot (capped at `thread-count`). */
  @Input()
  set unreadCount(value: UndCommentPinElement['unreadCount']) {
    this.#el.unreadCount = value;
  }
  get unreadCount(): UndCommentPinElement['unreadCount'] {
    return this.#el.unreadCount;
  }

  /** Draws the pin as the current target (a 2px accent ring). Visual only. */
  @Input({ transform: booleanAttribute })
  set highlighted(value: boolean) {
    this.#el.highlighted = value;
  }
  get highlighted(): UndCommentPinElement['highlighted'] {
    return this.#el.highlighted;
  }

  /** Makes the pin unavailable (it stays focusable and is announced as disabled). */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndCommentPinElement['disabled'] {
    return this.#el.disabled;
  }

  /** Participants, lead first; when unset, the `und-avatar` children are read. */
  @Input()
  set participants(value: UndCommentPinElement['participants']) {
    this.#el.participants = value;
  }
  get participants(): UndCommentPinElement['participants'] {
    return this.#el.participants;
  }
}
