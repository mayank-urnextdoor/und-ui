'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/segmented-control-item.js';
import type { UndSegmentedControlItem as UndSegmentedControlItemElement } from '@und-ui/core';

export interface UndSegmentedControlItemProps
  extends Omit<HTMLAttributes<UndSegmentedControlItemElement>, 'labelHidden' | 'value' | 'label' | 'description' | 'checked' | 'disabled'> {
  /** Shows only the icon; the label still names the segment for assistive technology. */
  labelHidden?: UndSegmentedControlItemElement['labelHidden'];
  /** Value submitted, and the group's `value`, when this option is checked. */
  value?: UndSegmentedControlItemElement['value'];
  /** Visible label text (or pass the label as children). */
  label?: UndSegmentedControlItemElement['label'];
  /** Help text under the option label. */
  description?: UndSegmentedControlItemElement['description'];
  /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
  checked?: UndSegmentedControlItemElement['checked'];
  /** Disables this option only. */
  disabled?: UndSegmentedControlItemElement['disabled'];
  ref?: Ref<UndSegmentedControlItemElement>;
}

/** One segment of a segmented control. */
export function UndSegmentedControlItem(props: UndSegmentedControlItemProps): ReactElement {
  return createElement('und-segmented-control-item', props);
}
