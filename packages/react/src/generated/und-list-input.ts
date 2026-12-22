'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/list-input.js';
import type { UndListInput as UndListInputElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndListInputProps
  extends Omit<HTMLAttributes<UndListInputElement>, 'label' | 'description' | 'itemName' | 'required' | 'disabled' | 'reorderable' | 'maxItems' | 'status' | 'statusMessage' | 'initialValue' | 'value' | 'onChange'> {
  /** Visible label; names the list. */
  label?: UndListInputElement['label'];
  /** Hint under the label. */
  description?: UndListInputElement['description'];
  /** Singular noun for one record, used in button names and announcements ("tag", "guest"). */
  itemName?: UndListInputElement['itemName'];
  /** Shows the "Required" marker after the label. */
  required?: UndListInputElement['required'];
  /** Disables Add, Remove, reordering and every control. */
  disabled?: UndListInputElement['disabled'];
  /** Adds a reorder handle to each record. */
  reorderable?: UndListInputElement['reorderable'];
  /** Most records allowed; Add hides at the limit. */
  maxItems?: UndListInputElement['maxItems'];
  /** List status: `error`, `warning` or `success`, shown with `status-message` under the list. */
  status?: UndListInputElement['status'];
  /** Message for the list `status`. */
  statusMessage?: UndListInputElement['statusMessage'];
  /** Initial records as JSON (`[{"email":"a@b.co"}]`). Read the live records with `value`. */
  initialValue?: UndListInputElement['initialValue'];
  /** The records: one object per row, field name to control value. */
  value?: UndListInputElement['value'];
  /** After a record is added, removed or moved (field edits fire their own `input` and `change`). */
  onChange?: (event: UndEvent<Event, UndListInputElement>) => void;
  ref?: Ref<UndListInputElement>;
}

/** An editable, optionally reorderable list of records of form controls. */
export function UndListInput(props: UndListInputProps): ReactElement {
  const { onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndListInputElement, 'value'>('value', props.value, ref);
  return createElement('und-list-input', {
    ...rest,
    ref: controlled.ref,
    'onchange': (event: UndEvent<Event, UndListInputElement>) => {
      onChange?.(event);
      controlled.settle();
    },
  });
}
