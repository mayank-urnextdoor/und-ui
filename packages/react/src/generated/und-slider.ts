'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/slider.js';
import type { UndSlider as UndSliderElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndSliderProps
  extends Omit<HTMLAttributes<UndSliderElement>, 'valueDisplay' | 'unit' | 'marks' | 'value' | 'valueEnd' | 'min' | 'max' | 'step' | 'largeStep' | 'range' | 'startLabel' | 'endLabel' | 'formatOptions' | 'valueText' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onInput' | 'onChange'> {
  /** `text` shows the formatted value after the track (`none`, the default, shows nothing). */
  valueDisplay?: UndSliderElement['valueDisplay'];
  /** Unit for the shown and announced value, as an `Intl.NumberFormat` unit (`percent`, `fahrenheit`, `kilobyte`): "72°F". Ignored when `formatOptions` is set. */
  unit?: UndSliderElement['unit'];
  /** Tick marks along the track: comma-separated values, each optionally `value:label` (`0,25,50,75,100` labels each tick with its value; `0:Low,100:High`). */
  marks?: UndSliderElement['marks'];
  /** The value (single mode) or the start of the range (range mode). */
  value?: UndSliderElement['value'];
  /** The end of the range (range mode). Defaults to `max`. */
  valueEnd?: UndSliderElement['valueEnd'];
  /** Smallest value. */
  min?: UndSliderElement['min'];
  /** Largest value. */
  max?: UndSliderElement['max'];
  /** Granularity of the value (arrow keys move one step). */
  step?: UndSliderElement['step'];
  /** Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`. */
  largeStep?: UndSliderElement['largeStep'];
  /** Two thumbs: `value` is the start and `value-end` the end of the range. */
  range?: UndSliderElement['range'];
  /** Accessible name suffix of the start thumb in range mode. */
  startLabel?: UndSliderElement['startLabel'];
  /** Accessible name suffix of the end thumb in range mode. */
  endLabel?: UndSliderElement['endLabel'];
  /** `Intl.NumberFormat` options for `aria-valuetext`, in the element's language, for example `{ style: 'currency', currency: 'INR' }` gives "₹1,50,000" in `en-IN`. */
  formatOptions?: UndSliderElement['formatOptions'];
  /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
  valueText?: UndSliderElement['valueText'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndSliderElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndSliderElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndSliderElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndSliderElement['required'];
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndSliderElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndSliderElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndSliderElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndSliderElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndSliderElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndSliderElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndSliderElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndSliderElement['labelTooltip'];
  /** Native `input` from the moving thumb, continuously while it moves. */
  onInput?: (event: UndEvent<InputEvent, UndSliderElement>) => void;
  /** Native `change` when the user commits a value. */
  onChange?: (event: UndEvent<Event, UndSliderElement>) => void;
  ref?: Ref<UndSliderElement>;
}

/** A slider for a value or a range, with Intl-formatted value text. */
export function UndSlider(props: UndSliderProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndSliderElement, 'value'>('value', props.value, ref);
  return createElement('und-slider', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<InputEvent, UndSliderElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
