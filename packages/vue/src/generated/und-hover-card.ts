// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/hover-card.js';
import type { UndHoverCard as UndHoverCardElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A preview card shown on hover and keyboard focus. */
export const UndHoverCard = defineComponent({
  name: 'UndHoverCard',
  props: {
    ...nativeListenerProps,
    /** Whether the card is visible. Set it to show or hide the card from code. */
    open: { type: Boolean as PropType<UndHoverCardElement['open']>, default: undefined },
    /** Id of the trigger element, in the same tree. Defaults to the previous sibling element. */
    htmlFor: { type: String as PropType<UndHoverCardElement['htmlFor']>, default: undefined },
    /** Preferred side; flips when there is not enough room. */
    placement: { type: String as PropType<UndHoverCardElement['placement']>, default: undefined },
    /** Gap between the trigger and the card, in pixels. */
    offset: { type: Number as PropType<UndHoverCardElement['offset']>, default: undefined },
    /** Hover delay before showing, in ms. Keyboard focus shows it after the same delay. */
    openDelay: { type: Number as PropType<UndHoverCardElement['openDelay']>, default: undefined },
    /** Delay before hiding after the pointer or focus leaves, in ms. */
    closeDelay: { type: Number as PropType<UndHoverCardElement['closeDelay']>, default: undefined },
    /** Stops the card from showing. */
    disabled: { type: Boolean as PropType<UndHoverCardElement['disabled']>, default: undefined },
    /** Accessible name of the card (for example "Asha Rao, profile preview"). */
    label: { type: String as PropType<UndHoverCardElement['label']>, default: undefined },
    /** Dashed underline on a plain text trigger, hinting that it opens a card. `auto` (default) marks a trigger that holds only text and is not a link or control; `on` always marks it; `off` never does. A trigger that sets its own `text-decoration` is left alone. */
    indication: { type: String as PropType<UndHoverCardElement['indication']>, default: undefined },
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
        'und-hover-card',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<{ open: boolean; reason: string }>) => emit('und-open-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
