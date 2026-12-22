'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/segmented-control.js';
import type { UndSegmentedControl as UndSegmentedControlElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndSegmentedControlProps
  extends Omit<HTMLAttributes<UndSegmentedControlElement>, 'orientation' | 'size' | 'layout' | 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'name' | 'required' | 'disabled' | 'onInput' | 'onChange'> {
  /** Layout of the segments. Unlike a plain radio group, a segmented control is horizontal by default. The arrow keys work in both directions either way. */
  orientation?: UndSegmentedControlElement['orientation'];
  /** `md` (default) or `sm` (20px segments, 12px text). */
  size?: UndSegmentedControlElement['size'];
  /** `hug` (default) sizes segments to their content; `fill` stretches the control to its container and shares the width equally. */
  layout?: UndSegmentedControlElement['layout'];
  /** Visible group label (referenced by `aria-labelledby`). */
  label?: UndSegmentedControlElement['label'];
  /** Help text for the group, referenced by `aria-describedby`. */
  description?: UndSegmentedControlElement['description'];
  /** Error message for the group. Setting it marks the group invalid. */
  error?: UndSegmentedControlElement['error'];
  /** Value of the checked option (`''` when none is checked). */
  value?: UndSegmentedControlElement['value'];
  /** Value checked after a form reset (defaults to the initial value). */
  defaultValue?: UndSegmentedControlElement['defaultValue'];
  /** Name shared by the options and submitted with the form data. */
  name?: UndSegmentedControlElement['name'];
  /** Requires a choice before the form submits. */
  required?: UndSegmentedControlElement['required'];
  /** Disables every option. */
  disabled?: UndSegmentedControlElement['disabled'];
  /** Native `input` from the segment that became checked. */
  onInput?: (event: UndEvent<InputEvent, UndSegmentedControlElement>) => void;
  /** Native `change` from the segment that became checked. */
  onChange?: (event: UndEvent<Event, UndSegmentedControlElement>) => void;
  ref?: Ref<UndSegmentedControlElement>;
}

/** A single-choice control of adjacent segments with an animated indicator. */
export function UndSegmentedControl(props: UndSegmentedControlProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndSegmentedControlElement, 'value'>('value', props.value, ref);
  return createElement('und-segmented-control', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<InputEvent, UndSegmentedControlElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
