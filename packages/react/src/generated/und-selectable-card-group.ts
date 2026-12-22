'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/selectable-card-group.js';
import type { UndSelectableCardGroup as UndSelectableCardGroupElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndSelectableCardGroupProps
  extends Omit<HTMLAttributes<UndSelectableCardGroupElement>, 'label' | 'description' | 'error' | 'name' | 'type' | 'orientation' | 'disabled' | 'required' | 'labelHidden' | 'initialValue' | 'value' | 'onChange'> {
  /** Visible group label; names the group. */
  label?: UndSelectableCardGroupElement['label'];
  /** Hint under the label, referenced by `aria-describedby`. */
  description?: UndSelectableCardGroupElement['description'];
  /** Error message under the cards; marks every card's input invalid. */
  error?: UndSelectableCardGroupElement['error'];
  /** Form name given to every card's input (a generated one when unset). */
  name?: UndSelectableCardGroupElement['name'];
  /** `single` (default): one choice, radio semantics. `multiple`: any number, checkbox semantics. */
  type?: UndSelectableCardGroupElement['type'];
  /** `horizontal` (default): cards in a wrapping row. `vertical`: one column. */
  orientation?: UndSelectableCardGroupElement['orientation'];
  /** Disables every card. */
  disabled?: UndSelectableCardGroupElement['disabled'];
  /** Shows the "Required" marker after the label. */
  required?: UndSelectableCardGroupElement['required'];
  /** Hides the label and description visually (they still name the group). */
  labelHidden?: UndSelectableCardGroupElement['labelHidden'];
  /** Initial choice: the `value` of the card to check (comma-separated for `multiple`). Read the live selection with the `value` property. */
  initialValue?: UndSelectableCardGroupElement['initialValue'];
  /** The chosen value (`single`, `''` when none) or values (`multiple`). */
  value?: UndSelectableCardGroupElement['value'];
  /** Native `change` from the card the user chose (read `value` for the selection). */
  onChange?: (event: UndEvent<Event, UndSelectableCardGroupElement>) => void;
  ref?: Ref<UndSelectableCardGroupElement>;
}

/** A labelled radio or checkbox group of selectable cards. */
export function UndSelectableCardGroup(props: UndSelectableCardGroupProps): ReactElement {
  const { onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndSelectableCardGroupElement, 'value'>('value', props.value, ref);
  return createElement('und-selectable-card-group', {
    ...rest,
    ref: controlled.ref,
    'onchange': (event: UndEvent<Event, UndSelectableCardGroupElement>) => {
      onChange?.(event);
      controlled.settle();
    },
  });
}
