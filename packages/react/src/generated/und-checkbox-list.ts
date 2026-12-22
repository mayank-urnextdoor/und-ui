'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/checkbox-list.js';
import type { UndCheckboxList as UndCheckboxListElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndCheckboxListProps
  extends Omit<HTMLAttributes<UndCheckboxListElement>, 'dividers' | 'label' | 'description' | 'error' | 'name' | 'required' | 'disabled' | 'value' | 'onChange'> {
  /** Draws a hairline between rows. */
  dividers?: UndCheckboxListElement['dividers'];
  /** Visible group label (referenced by `aria-labelledby`). */
  label?: UndCheckboxListElement['label'];
  /** Help text for the group, referenced by `aria-describedby`. */
  description?: UndCheckboxListElement['description'];
  /** Error message for the group. Setting it marks the options invalid. */
  error?: UndCheckboxListElement['error'];
  /** Name shared by the options and submitted with the form data (one entry per checked option). */
  name?: UndCheckboxListElement['name'];
  /** Requires at least one checked option before the form submits. */
  required?: UndCheckboxListElement['required'];
  /** Disables every option. */
  disabled?: UndCheckboxListElement['disabled'];
  /** Values of the checked options, in DOM order. Setting it checks exactly those options. */
  value?: UndCheckboxListElement['value'];
  /** Native `change` from the checkbox the user toggled (read `value` for the whole selection). */
  onChange?: (event: UndEvent<Event, UndCheckboxListElement>) => void;
  ref?: Ref<UndCheckboxListElement>;
}

/** A labelled list of checkbox options as card-like rows with descriptions. */
export function UndCheckboxList(props: UndCheckboxListProps): ReactElement {
  const { onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndCheckboxListElement, 'value'>('value', props.value, ref);
  return createElement('und-checkbox-list', {
    ...rest,
    ref: controlled.ref,
    'onchange': (event: UndEvent<Event, UndCheckboxListElement>) => {
      onChange?.(event);
      controlled.settle();
    },
  });
}
