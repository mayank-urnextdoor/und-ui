// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/segmented-control-item.js';
import type { UndSegmentedControlItem as UndSegmentedControlItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** One segment of a segmented control. */
export const UndSegmentedControlItem = defineComponent({
  name: 'UndSegmentedControlItem',
  props: {
    ...nativeListenerProps,
    /** Shows only the icon; the label still names the segment for assistive technology. */
    labelHidden: { type: Boolean as PropType<UndSegmentedControlItemElement['labelHidden']>, default: undefined },
    /** Value submitted, and the group's `value`, when this option is checked. */
    value: { type: String as PropType<UndSegmentedControlItemElement['value']>, default: undefined },
    /** Visible label text (or pass the label as children). */
    label: { type: String as PropType<UndSegmentedControlItemElement['label']>, default: undefined },
    /** Help text under the option label. */
    description: { type: String as PropType<UndSegmentedControlItemElement['description']>, default: undefined },
    /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
    checked: { type: Boolean as PropType<UndSegmentedControlItemElement['checked']>, default: undefined },
    /** Disables this option only. */
    disabled: { type: Boolean as PropType<UndSegmentedControlItemElement['disabled']>, default: undefined },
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
        'und-segmented-control-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
