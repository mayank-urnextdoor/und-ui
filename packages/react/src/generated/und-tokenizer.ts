'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tokenizer.js';
import type { UndTokenizer as UndTokenizerElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndTokenizerProps
  extends Omit<HTMLAttributes<UndTokenizerElement>, 'labelHidden' | 'optional' | 'status' | 'statusMessage' | 'statusVariant' | 'clearable' | 'clearLabel' | 'overflow' | 'moreLabel' | 'value' | 'options' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'max' | 'allowCustom' | 'allowDuplicates' | 'addOnBlur' | 'separators' | 'removeLabel' | 'addedMessage' | 'removedMessage' | 'maxMessage' | 'inputValue' | 'onInput' | 'onChange' | 'onUndChange' | 'onUndOpenChange'> {
  /** Hides the label (and description) visually; the label stays the accessible name. */
  labelHidden?: UndTokenizerElement['labelHidden'];
  /** Shows an "optional" marker after the label. */
  optional?: UndTokenizerElement['optional'];
  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
  status?: UndTokenizerElement['status'];
  /** Message shown for `status`. */
  statusMessage?: UndTokenizerElement['statusMessage'];
  /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
  statusVariant?: UndTokenizerElement['statusVariant'];
  /** Shows a button that removes every token while there are tokens. */
  clearable?: UndTokenizerElement['clearable'];
  /** Accessible name of the clear-all button. */
  clearLabel?: UndTokenizerElement['clearLabel'];
  /** Tokens that do not fit on one line while the field is not focused: `wrap` (default, every token shows), `inline` (one line and a "+N more" count; focusing expands the field in place) or `layer` (the same, but the expanded field overlays the content below instead of pushing it down). */
  overflow?: UndTokenizerElement['overflow'];
  /** Text of the hidden-token count; `{count}` is replaced. */
  moreLabel?: UndTokenizerElement['moreLabel'];
  /** The token values. Set it to replace the tokens; the form gets one entry per value. Until it is set, `<option selected>` children are the first tokens. */
  value?: UndTokenizerElement['value'];
  /** Suggestions as data. When set, light-DOM options are ignored. */
  options?: UndTokenizerElement['options'];
  /** Visible label text, shown above the field and used as its accessible name. */
  label?: UndTokenizerElement['label'];
  /** Help text under the label, announced as the input's description. */
  description?: UndTokenizerElement['description'];
  /** Error message. Marks the input invalid and shows the message with a visually hidden "Error:" prefix. */
  error?: UndTokenizerElement['error'];
  /** Placeholder text of the input (hidden once there are tokens). */
  placeholder?: UndTokenizerElement['placeholder'];
  /** Form field name; each token is submitted as its own entry. */
  name?: UndTokenizerElement['name'];
  /** Size of the control. */
  size?: UndTokenizerElement['size'];
  /** Disables the control. */
  disabled?: UndTokenizerElement['disabled'];
  /** Requires at least one token. */
  required?: UndTokenizerElement['required'];
  /** Whether the suggestions are open. */
  open?: UndTokenizerElement['open'];
  /** Maximum number of tokens (0 means no limit). */
  max?: UndTokenizerElement['max'];
  /** Accept free text as a token. When off, only listed options can be added. */
  allowCustom?: UndTokenizerElement['allowCustom'];
  /** Allow the same value twice. */
  allowDuplicates?: UndTokenizerElement['allowDuplicates'];
  /** Turn pending text into a token when focus leaves the control. */
  addOnBlur?: UndTokenizerElement['addOnBlur'];
  /** Characters that end a token while typing or pasting (Enter always does). */
  separators?: UndTokenizerElement['separators'];
  /** Accessible name of each remove button; `{label}` is replaced by the token text. */
  removeLabel?: UndTokenizerElement['removeLabel'];
  /** Announcement after adding; `{label}` is replaced. */
  addedMessage?: UndTokenizerElement['addedMessage'];
  /** Announcement after removing; `{label}` is replaced. */
  removedMessage?: UndTokenizerElement['removedMessage'];
  /** Announcement when the limit is reached; `{max}` is replaced. */
  maxMessage?: UndTokenizerElement['maxMessage'];
  /** The text currently in the input. */
  inputValue?: UndTokenizerElement['inputValue'];
  /** Tokens were added or removed by the user. */
  onInput?: (event: UndEvent<Event, UndTokenizerElement>) => void;
  /** Tokens were added or removed by the user. */
  onChange?: (event: UndEvent<Event, UndTokenizerElement>) => void;
  /** Tokens were added or removed; the detail says which. (`change` fires as well.) */
  onUndChange?: (event: UndEvent<CustomEvent<unknown>, UndTokenizerElement>) => void;
  /** The suggestions opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndTokenizerElement>) => void;
  ref?: Ref<UndTokenizerElement>;
}

/** A tag input with removable tokens and optional suggestions. */
export function UndTokenizer(props: UndTokenizerProps): ReactElement {
  const { onInput, onChange, onUndChange, onUndOpenChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndTokenizerElement, 'value'>('value', props.value, ref);
  return createElement('und-tokenizer', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<Event, UndTokenizerElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
    'onund-change': onUndChange,
    'onund-open-change': onUndOpenChange,
  });
}
