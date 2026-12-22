'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/toggle-button-group.js';
import type { UndToggleButtonGroup as UndToggleButtonGroupElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndToggleButtonGroupProps
  extends Omit<HTMLAttributes<UndToggleButtonGroupElement>, 'multiple' | 'value' | 'name' | 'required' | 'disabled' | 'variant' | 'label' | 'orientation' | 'elevation' | 'onUndChange'> {
  /** Allows more than one pressed item. */
  multiple?: UndToggleButtonGroupElement['multiple'];
  /** Values of the pressed items. As an attribute: space-separated values (use the property for values that contain spaces). The initial value is what a form reset restores. */
  value?: UndToggleButtonGroupElement['value'];
  /** Name submitted with the form data, once per pressed item. */
  name?: UndToggleButtonGroupElement['name'];
  /** Requires a selection: in single mode the pressed item cannot be cleared, and the form does not submit while nothing is pressed. */
  required?: UndToggleButtonGroupElement['required'];
  /** Disables every item. */
  disabled?: UndToggleButtonGroupElement['disabled'];
  /** `attached` joins the buttons into one strip; `separated` spaces them. */
  variant?: UndToggleButtonGroupElement['variant'];
  /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
  label?: UndToggleButtonGroupElement['label'];
  /** Direction the buttons are laid out in. */
  orientation?: UndToggleButtonGroupElement['orientation'];
  /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
  elevation?: UndToggleButtonGroupElement['elevation'];
  /** The user changed the selection. */
  onUndChange?: (event: UndEvent<CustomEvent<unknown>, UndToggleButtonGroupElement>) => void;
  ref?: Ref<UndToggleButtonGroupElement>;
}

/** A group of toggle buttons with single or multiple selection. */
export function UndToggleButtonGroup(props: UndToggleButtonGroupProps): ReactElement {
  const { onUndChange, ...rest } = props;
  return createElement('und-toggle-button-group', {
    ...rest,
    'onund-change': onUndChange,
  });
}
