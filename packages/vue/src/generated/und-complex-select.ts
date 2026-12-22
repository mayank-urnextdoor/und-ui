// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/complex-select.js';
import type { UndComplexSelect as UndComplexSelectElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A select-style trigger that opens custom content. */
export const UndComplexSelect = defineComponent({
  name: 'UndComplexSelect',
  props: {
    ...nativeListenerProps,
    /** Where the content opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
    presentation: { type: String as PropType<UndComplexSelectElement['presentation']>, default: undefined },
    /** Visible label text; also names the trigger and the popup. */
    label: { type: String as PropType<UndComplexSelectElement['label']>, default: undefined },
    /** Help text under the label. */
    description: { type: String as PropType<UndComplexSelectElement['description']>, default: undefined },
    /** Error message shown under the trigger. */
    error: { type: String as PropType<UndComplexSelectElement['error']>, default: undefined },
    /** Trigger text while `trigger-label` is empty. */
    placeholder: { type: String as PropType<UndComplexSelectElement['placeholder']>, default: undefined },
    /** What the trigger shows: the current value in words. */
    triggerLabel: { type: String as PropType<UndComplexSelectElement['triggerLabel']>, default: undefined },
    /** Size of the trigger. */
    size: { type: String as PropType<UndComplexSelectElement['size']>, default: undefined },
    /** Disables the trigger. */
    disabled: { type: Boolean as PropType<UndComplexSelectElement['disabled']>, default: undefined },
    /** Shows the "required" marker after the label. */
    required: { type: Boolean as PropType<UndComplexSelectElement['required']>, default: undefined },
    /** Whether the popup is open. */
    open: { type: Boolean as PropType<UndComplexSelectElement['open']>, default: undefined },
    /** Where the popup opens relative to the trigger. */
    placement: { type: null as unknown as PropType<UndComplexSelectElement['placement']>, default: undefined },
    /** Look of the trigger: `default` or `ghost`. */
    variant: { type: String as PropType<UndComplexSelectElement['variant']>, default: undefined },
    /** Hides the label visually; it stays the accessible name. */
    labelHidden: { type: Boolean as PropType<UndComplexSelectElement['labelHidden']>, default: undefined },
    /** Shows an "optional" marker after the label. */
    optional: { type: Boolean as PropType<UndComplexSelectElement['optional']>, default: undefined },
    /** Non-blocking status: `warning` or `success`. */
    status: { type: String as PropType<UndComplexSelectElement['status']>, default: undefined },
    /** Message shown for `status`. */
    statusMessage: { type: String as PropType<UndComplexSelectElement['statusMessage']>, default: undefined },
    /** Where the status or error message sits: `attached`, `detached` or `tooltip`. */
    statusVariant: { type: String as PropType<UndComplexSelectElement['statusVariant']>, default: undefined },
  },
  emits: {
    'und-open-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-complex-select',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<unknown>) => emit('und-open-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
