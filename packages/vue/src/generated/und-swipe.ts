// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/swipe.js';
import type { UndSwipe as UndSwipeElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A row that uncovers actions when swiped sideways. */
export const UndSwipe = defineComponent({
  name: 'UndSwipe',
  props: {
    ...nativeListenerProps,
    /** What a swipe does: `reveal` rests the row open with every action a real button; `commit` runs the outermost action when the swipe goes far enough. */
    behavior: { type: String as PropType<UndSwipeElement['behavior']>, default: undefined },
    /** The side currently open (`leading` or `trailing`), if any. Set it to open a side from code, or remove it to close. */
    open: { type: null as unknown as PropType<UndSwipeElement['open']>, default: undefined },
    /** Turns the gesture off. The actions stay in the DOM. */
    disabled: { type: Boolean as PropType<UndSwipeElement['disabled']>, default: undefined },
  },
  emits: {
    'und-swipe-change': (_event: CustomEvent<unknown>) => true,
    'und-swipe-action': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-swipe',
        {
          ...defined,
        onUndSwipeChange: (event: CustomEvent<unknown>) => emit('und-swipe-change', event),
        onUndSwipeAction: (event: CustomEvent<unknown>) => emit('und-swipe-action', event),
        },
        slots.default?.(),
      );
    };
  },
});
