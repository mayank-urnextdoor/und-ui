'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/radio-group.js';
import type { UndRadioGroup as UndRadioGroupElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndRadioGroupProps
  extends Omit<HTMLAttributes<UndRadioGroupElement>, 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'name' | 'required' | 'disabled' | 'orientation' | 'onInput' | 'onChange'> {
  /** Visible group label (referenced by `aria-labelledby`). */
  label?: UndRadioGroupElement['label'];
  /** Help text for the group, referenced by `aria-describedby`. */
  description?: UndRadioGroupElement['description'];
  /** Error message for the group. Setting it marks the group invalid. */
  error?: UndRadioGroupElement['error'];
  /** Value of the checked option (`''` when none is checked). */
  value?: UndRadioGroupElement['value'];
  /** Value checked after a form reset (defaults to the initial value). */
  defaultValue?: UndRadioGroupElement['defaultValue'];
  /** Name shared by the options and submitted with the form data. */
  name?: UndRadioGroupElement['name'];
  /** Requires a choice before the form submits. */
  required?: UndRadioGroupElement['required'];
  /** Disables every option. */
  disabled?: UndRadioGroupElement['disabled'];
  /** Layout of the options. Arrow keys work in both directions either way. */
  orientation?: UndRadioGroupElement['orientation'];
  /** Native `input` from the option that became checked. */
  onInput?: (event: UndEvent<InputEvent, UndRadioGroupElement>) => void;
  /** Native `change` from the option that became checked (`event.target.value` is the new value). */
  onChange?: (event: UndEvent<Event, UndRadioGroupElement>) => void;
  ref?: Ref<UndRadioGroupElement>;
}

/** A labelled group of radio options with description and error. */
export function UndRadioGroup(props: UndRadioGroupProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndRadioGroupElement, 'value'>('value', props.value, ref);
  return createElement('und-radio-group', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<InputEvent, UndRadioGroupElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
