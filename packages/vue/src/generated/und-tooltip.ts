// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/tooltip.js';
import type { UndTooltip as UndTooltipElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A text hint shown on hover and keyboard focus. */
export const UndTooltip = defineComponent({
  name: 'UndTooltip',
  props: {
    ...nativeListenerProps,
    /** Whether the tooltip is visible. Set it to show or hide the tooltip from code. */
    open: { type: Boolean as PropType<UndTooltipElement['open']>, default: undefined },
    /** Id of the trigger element, in the same tree as the tooltip. Defaults to the previous sibling element. */
    htmlFor: { type: String as PropType<UndTooltipElement['htmlFor']>, default: undefined },
    /** Preferred side; flips when there is not enough room. */
    placement: { type: String as PropType<UndTooltipElement['placement']>, default: undefined },
    /** Gap between the trigger and the tooltip, in pixels. */
    offset: { type: Number as PropType<UndTooltipElement['offset']>, default: undefined },
    /** Hover delay before showing, in ms. Keyboard focus shows it immediately. */
    openDelay: { type: Number as PropType<UndTooltipElement['openDelay']>, default: undefined },
    /** Delay before hiding after the pointer leaves, in ms, so the pointer can reach the tooltip. */
    closeDelay: { type: Number as PropType<UndTooltipElement['closeDelay']>, default: undefined },
    /** Stops the tooltip from showing. */
    disabled: { type: Boolean as PropType<UndTooltipElement['disabled']>, default: undefined },
  },
  emits: {
    'und-open-change': (_event: CustomEvent<{ open: boolean; reason: string }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-tooltip',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<{ open: boolean; reason: string }>) => emit('und-open-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
