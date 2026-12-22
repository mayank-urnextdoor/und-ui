// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/avatar-group-overflow.js';
import type { UndAvatarGroupOverflow as UndAvatarGroupOverflowElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** The "+N" overflow counter of an avatar group. */
export const UndAvatarGroupOverflow = defineComponent({
  name: 'UndAvatarGroupOverflow',
  props: {
    ...nativeListenerProps,
    /** Number of people the group does not show. */
    count: { type: Number as PropType<UndAvatarGroupOverflowElement['count']>, default: undefined },
    /** Accessible name; `{count}` is replaced by the count (default `{count} more`). Localize it. */
    label: { type: String as PropType<UndAvatarGroupOverflowElement['label']>, default: undefined },
    /** Renders the counter as a button (listen for `click`). */
    interactive: { type: Boolean as PropType<UndAvatarGroupOverflowElement['interactive']>, default: undefined },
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
        'und-avatar-group-overflow',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
