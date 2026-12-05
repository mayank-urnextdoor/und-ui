// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/avatar-group.js';
import type { UndAvatarGroup as UndAvatarGroupElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Overlapping avatars with an overflow counter. */
export const UndAvatarGroup = defineComponent({
  name: 'UndAvatarGroup',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the group, such as "Project members". */
    label: { type: String as PropType<UndAvatarGroupElement['label']>, default: undefined },
    /** Maximum number of avatars shown before the "+N" counter. */
    max: { type: Number as PropType<UndAvatarGroupElement['max']>, default: undefined },
    /** Size of the overlap and of the "+N" counter; match it to the avatars. */
    size: { type: String as PropType<UndAvatarGroupElement['size']>, default: undefined },
    /** Corner style of the rings and the "+N" counter; match it to the avatars. */
    shape: { type: String as PropType<UndAvatarGroupElement['shape']>, default: undefined },
    /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
    moreLabel: { type: String as PropType<UndAvatarGroupElement['moreLabel']>, default: undefined },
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
        'und-avatar-group',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
