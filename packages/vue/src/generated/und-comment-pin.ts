// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/comment-pin.js';
import type { UndCommentPin as UndCommentPinElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A speech-bubble button that marks a comment thread. */
export const UndCommentPin = defineComponent({
  name: 'UndCommentPin',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the button and its tooltip ("Open comment from Maya Chen"). */
    label: { type: String as PropType<UndCommentPinElement['label']>, default: undefined },
    /** Pin height: `sm` 28px (default), `md` 32px, `lg` 36px. */
    size: { type: String as PropType<UndCommentPinElement['size']>, default: undefined },
    /** Threads this pin stands for; above one, the grouped look with the total. */
    threadCount: { type: Number as PropType<UndCommentPinElement['threadCount']>, default: undefined },
    /** Threads with unread activity; above zero, an accent dot (capped at `thread-count`). */
    unreadCount: { type: Number as PropType<UndCommentPinElement['unreadCount']>, default: undefined },
    /** Draws the pin as the current target (a 2px accent ring). Visual only. */
    highlighted: { type: Boolean as PropType<UndCommentPinElement['highlighted']>, default: undefined },
    /** Makes the pin unavailable (it stays focusable and is announced as disabled). */
    disabled: { type: Boolean as PropType<UndCommentPinElement['disabled']>, default: undefined },
    /** Participants, lead first; when unset, the `und-avatar` children are read. */
    participants: { type: null as unknown as PropType<UndCommentPinElement['participants']>, default: undefined },
  },
  emits: {
  },
  setup(props, { slots }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-comment-pin',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
