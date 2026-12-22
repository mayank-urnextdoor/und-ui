'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/textarea.js';
import type { UndTextarea as UndTextareaElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndTextareaProps
  extends Omit<HTMLAttributes<UndTextareaElement>, 'size' | 'showCount' | 'value' | 'defaultValue' | 'rows' | 'autoResize' | 'resize' | 'readOnly' | 'placeholder' | 'autocomplete' | 'minLength' | 'maxLength' | 'loading' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onInput' | 'onChange'> {
  /** Size: `lg` adds block padding (`sm` and `md` match Astryx and look alike). */
  size?: UndTextareaElement['size'];
  /** Shows a character counter in the bottom corner. With `maxlength` it reads "12/200" and turns red at the limit. */
  showCount?: UndTextareaElement['showCount'];
  /** Current value. The initial value is also the default restored by a form reset, as on a native textarea. */
  value?: UndTextareaElement['value'];
  /** Value restored on form reset (defaults to the initial `value`). */
  defaultValue?: UndTextareaElement['defaultValue'];
  /** Visible rows (the minimum while auto-resizing). */
  rows?: UndTextareaElement['rows'];
  /** Grows the field with its content (up to `--und-textarea-max-height`). */
  autoResize?: UndTextareaElement['autoResize'];
  /** Which directions the user can resize the field in. */
  resize?: UndTextareaElement['resize'];
  /** Makes the value read-only (still focusable and submitted). */
  readOnly?: UndTextareaElement['readOnly'];
  /** Placeholder hint. Never a substitute for a label. */
  placeholder?: UndTextareaElement['placeholder'];
  /** Autofill hint, passed through (WCAG 1.3.5). */
  autocomplete?: UndTextareaElement['autocomplete'];
  /** Minimum length (native validation). */
  minLength?: UndTextareaElement['minLength'];
  /** Maximum length (native, counted in UTF-16 code units). */
  maxLength?: UndTextareaElement['maxLength'];
  /** Shows a spinner inside the box and marks the textarea `aria-busy`. */
  loading?: UndTextareaElement['loading'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndTextareaElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndTextareaElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndTextareaElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndTextareaElement['required'];
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndTextareaElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndTextareaElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndTextareaElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndTextareaElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndTextareaElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndTextareaElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndTextareaElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndTextareaElement['labelTooltip'];
  /** Native `input` from the inner `<textarea>`. `event.isComposing` is true during IME composition. */
  onInput?: (event: UndEvent<InputEvent, UndTextareaElement>) => void;
  /** Native `change`: fires when the value is committed, never in the middle of IME composition. */
  onChange?: (event: UndEvent<Event, UndTextareaElement>) => void;
  ref?: Ref<UndTextareaElement>;
}

/** A labelled multi-line text input that can grow with its content. */
export function UndTextarea(props: UndTextareaProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndTextareaElement, 'value'>('value', props.value, ref);
  return createElement('und-textarea', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<InputEvent, UndTextareaElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
