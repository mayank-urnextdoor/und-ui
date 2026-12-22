'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/radio-list.js';
import type { UndRadioList as UndRadioListElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndRadioListProps
  extends Omit<HTMLAttributes<UndRadioListElement>, 'dividers' | 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'name' | 'required' | 'disabled' | 'orientation' | 'onInput' | 'onChange'> {
  /** Draws a hairline between rows. */
  dividers?: UndRadioListElement['dividers'];
  /** Visible group label (referenced by `aria-labelledby`). */
  label?: UndRadioListElement['label'];
  /** Help text for the group, referenced by `aria-describedby`. */
  description?: UndRadioListElement['description'];
  /** Error message for the group. Setting it marks the group invalid. */
  error?: UndRadioListElement['error'];
  /** Value of the checked option (`''` when none is checked). */
  value?: UndRadioListElement['value'];
  /** Value checked after a form reset (defaults to the initial value). */
  defaultValue?: UndRadioListElement['defaultValue'];
  /** Name shared by the options and submitted with the form data. */
  name?: UndRadioListElement['name'];
  /** Requires a choice before the form submits. */
  required?: UndRadioListElement['required'];
  /** Disables every option. */
  disabled?: UndRadioListElement['disabled'];
  /** Layout of the options. Arrow keys work in both directions either way. */
  orientation?: UndRadioListElement['orientation'];
  /** Native `input` from the option that became checked. */
  onInput?: (event: UndEvent<InputEvent, UndRadioListElement>) => void;
  /** Native `change` from the option that became checked. */
  onChange?: (event: UndEvent<Event, UndRadioListElement>) => void;
  ref?: Ref<UndRadioListElement>;
}

/** A labelled list of radio options as card-like rows with descriptions. */
export function UndRadioList(props: UndRadioListProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndRadioListElement, 'value'>('value', props.value, ref);
  return createElement('und-radio-list', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<InputEvent, UndRadioListElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
