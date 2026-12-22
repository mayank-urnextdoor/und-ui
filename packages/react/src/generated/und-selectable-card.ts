'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/selectable-card.js';
import type { UndSelectableCard as UndSelectableCardElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndSelectableCardProps
  extends Omit<HTMLAttributes<UndSelectableCardElement>, 'elevation' | 'color' | 'type' | 'hideIndicator' | 'checked' | 'defaultChecked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onInput' | 'onChange'> {
  /** Resting shadow depth: `none` (default), `low`, `med` or `high`. The selection ring layers on top. */
  elevation?: UndSelectableCardElement['elevation'];
  /** Fills the card with a tone (`blue`, `cyan`, `green`, `orange`, `pink`, `purple`, `red`, `teal`, `yellow`, `gray`); the selection ring takes the tone's edge colour. */
  color?: UndSelectableCardElement['color'];
  /** `checkbox` toggles on its own; `radio` selects one card of those that share a `name`. */
  type?: UndSelectableCardElement['type'];
  /** Hides the check circle or box: the selected ring alone shows the state. The native input stays for keyboard, forms and assistive technology. */
  hideIndicator?: UndSelectableCardElement['hideIndicator'];
  /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
  checked?: UndSelectableCardElement['checked'];
  /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
  defaultChecked?: UndSelectableCardElement['defaultChecked'];
  /** Value submitted with `name` when checked. */
  value?: UndSelectableCardElement['value'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndSelectableCardElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndSelectableCardElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndSelectableCardElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndSelectableCardElement['required'];
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndSelectableCardElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndSelectableCardElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndSelectableCardElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndSelectableCardElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndSelectableCardElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndSelectableCardElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndSelectableCardElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndSelectableCardElement['labelTooltip'];
  /** Native `input` from the inner input. */
  onInput?: (event: UndEvent<InputEvent, UndSelectableCardElement>) => void;
  /** Native `change` after the user selects or clears the card. */
  onChange?: (event: UndEvent<Event, UndSelectableCardElement>) => void;
  ref?: Ref<UndSelectableCardElement>;
}

/** A card that is a checkbox or radio, selectable anywhere on the card. */
export function UndSelectableCard(props: UndSelectableCardProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `checked` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndSelectableCardElement, 'checked'>('checked', props.checked, ref);
  return createElement('und-selectable-card', {
    ...rest,
    ref: controlled.ref,
    'oninput': onInput,
    'onchange': (event: UndEvent<Event, UndSelectableCardElement>) => {
      onChange?.(event);
      controlled.settle();
    },
  });
}
