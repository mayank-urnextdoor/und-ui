// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/popover.js';
import type { UndPopover as UndPopoverElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A floating panel anchored to a trigger. */
export const UndPopover = defineComponent({
  name: 'UndPopover',
  props: {
    ...nativeListenerProps,
    /** Whether the popover is open. Mirrors the native popover state. */
    open: { type: Boolean as PropType<UndPopoverElement['open']>, default: undefined },
    /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. `-start`/`-end` follow the text direction. */
    placement: { type: String as PropType<UndPopoverElement['placement']>, default: undefined },
    /** Gap between the trigger and the popover, in pixels. */
    offset: { type: Number as PropType<UndPopoverElement['offset']>, default: undefined },
    /** Id of the trigger in the same tree. The trigger becomes a native popover invoker (it toggles the popover and exposes `aria-expanded`). Without it, the first `[popovertarget]` or `[commandfor]` pointing at the popover is used. */
    htmlFor: { type: String as PropType<UndPopoverElement['htmlFor']>, default: undefined },
    /** `auto` (default): light dismiss (Escape, outside click) and one auto popover open at a time. `manual`: only explicit actions open and close it. */
    mode: { type: String as PropType<UndPopoverElement['mode']>, default: undefined },
    /** Accessible name of the popover (it is exposed as a non-modal dialog). */
    label: { type: String as PropType<UndPopoverElement['label']>, default: undefined },
  },
  emits: {
    'und-open-change': (_event: CustomEvent<{ open: boolean; reason: string }>) => true,
    'und-after-open': (_event: CustomEvent<undefined>) => true,
    'und-after-close': (_event: CustomEvent<undefined>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-popover',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<{ open: boolean; reason: string }>) => emit('und-open-change', event),
        onUndAfterOpen: (event: CustomEvent<undefined>) => emit('und-after-open', event),
        onUndAfterClose: (event: CustomEvent<undefined>) => emit('und-after-close', event),
        },
        slots.default?.(),
      );
    };
  },
});
