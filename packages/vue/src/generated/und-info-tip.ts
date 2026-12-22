// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/info-tip.js';
import type { UndInfoTip as UndInfoTipElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An "i" button that opens a help popover. */
export const UndInfoTip = defineComponent({
  name: 'UndInfoTip',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the button and the popover (localise it). */
    label: { type: String as PropType<UndInfoTipElement['label']>, default: undefined },
    /** Preferred side of the bubble relative to the button (default `top`). */
    placement: { type: String as PropType<UndInfoTipElement['placement']>, default: undefined },
    /** Icon size: `xsm` (12px), `sm` (16px, default), `md` (20px), `lg` (24px). The hit area stays at least 24px. */
    size: { type: String as PropType<UndInfoTipElement['size']>, default: undefined },
    /** Whether the popover is open. */
    open: { type: Boolean as PropType<UndInfoTipElement['open']>, default: undefined },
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
        'und-info-tip',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<{ open: boolean; reason: string }>) => emit('und-open-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
