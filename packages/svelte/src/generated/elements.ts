// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
import type { HTMLAttributes } from 'svelte/elements';
import type { UndButton as UndButtonElement, UndCheckbox as UndCheckboxElement, UndFormField as UndFormFieldElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndSlider as UndSliderElement, UndSwitch as UndSwitchElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    'und-button': Omit<HTMLAttributes<UndButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width'> & {
      /** Visual style. */
      variant?: UndButtonElement['variant'];
      /** Color intent. */
      tone?: UndButtonElement['tone'];
      /** Size of the button. */
      size?: UndButtonElement['size'];
      /** Behaviour inside a form, as on a native button. */
      type?: UndButtonElement['type'];
      /** Disables the button. It is removed from the tab order, as natively. For a focusable "disabled with explanation" button, use `loading` or wait for the planned `disabled-focusable` option. */
      disabled?: UndButtonElement['disabled'];
      /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
      loading?: UndButtonElement['loading'];
      /** Text announced through a polite live region when `loading` turns on. */
      loadingLabel?: UndButtonElement['loadingLabel'];
      /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner button). Prefer visible text when you can. */
      label?: UndButtonElement['label'];
      /** Name submitted with the form data when this button submits the form. */
      name?: UndButtonElement['name'];
      /** Value submitted with `name` when this button submits the form. */
      value?: UndButtonElement['value'];
      /** Stretches the button to the inline size of its container. */
      fullWidth?: UndButtonElement['fullWidth'];
      'loading-label'?: UndButtonElement['loadingLabel'];
      'full-width'?: boolean;
    };
    'und-checkbox': Omit<HTMLAttributes<UndCheckboxElement>, 'indeterminate' | 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
      indeterminate?: UndCheckboxElement['indeterminate'];
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndCheckboxElement['checked'];
      /** Checked state restored on form reset (defaults to the initial `checked`). */
      defaultChecked?: UndCheckboxElement['defaultChecked'];
      /** Value submitted with `name` when checked. */
      value?: UndCheckboxElement['value'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndCheckboxElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndCheckboxElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndCheckboxElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndCheckboxElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndCheckboxElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndCheckboxElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndCheckboxElement['name'];
      'default-checked'?: UndCheckboxElement['defaultChecked'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-form-field': Omit<HTMLAttributes<UndFormFieldElement>, 'label' | 'description' | 'error' | 'required' | 'optional'> & {
      /** Visible label text. */
      label?: UndFormFieldElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndFormFieldElement['description'];
      /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
      error?: UndFormFieldElement['error'];
      /** Marks the control required (also sets `required` on a native control). */
      required?: UndFormFieldElement['required'];
      /** Shows an "(optional)" marker after the label. */
      optional?: UndFormFieldElement['optional'];
    };
    'und-radio': Omit<HTMLAttributes<UndRadioElement>, 'value' | 'label' | 'description' | 'checked' | 'disabled'> & {
      /** Value submitted, and the group's `value`, when this option is checked. */
      value?: UndRadioElement['value'];
      /** Visible label text (or pass the label as children). */
      label?: UndRadioElement['label'];
      /** Help text under the option label. */
      description?: UndRadioElement['description'];
      /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
      checked?: UndRadioElement['checked'];
      /** Disables this option only. */
      disabled?: UndRadioElement['disabled'];
    };
    'und-radio-group': Omit<HTMLAttributes<UndRadioGroupElement>, 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'default-value' | 'name' | 'required' | 'disabled' | 'orientation'> & {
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
      'default-value'?: UndRadioGroupElement['defaultValue'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-slider': Omit<HTMLAttributes<UndSliderElement>, 'value' | 'valueEnd' | 'value-end' | 'min' | 'max' | 'step' | 'largeStep' | 'large-step' | 'range' | 'startLabel' | 'start-label' | 'endLabel' | 'end-label' | 'formatOptions' | 'valueText' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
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
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndSliderElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSliderElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSliderElement['name'];
      'value-end'?: UndSliderElement['valueEnd'];
      'large-step'?: UndSliderElement['largeStep'];
      'start-label'?: UndSliderElement['startLabel'];
      'end-label'?: UndSliderElement['endLabel'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-switch': Omit<HTMLAttributes<UndSwitchElement>, 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndSwitchElement['checked'];
      /** Checked state restored on form reset (defaults to the initial `checked`). */
      defaultChecked?: UndSwitchElement['defaultChecked'];
      /** Value submitted with `name` when checked. */
      value?: UndSwitchElement['value'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndSwitchElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndSwitchElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndSwitchElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndSwitchElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndSwitchElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSwitchElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSwitchElement['name'];
      'default-checked'?: UndSwitchElement['defaultChecked'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-text-field': Omit<HTMLAttributes<UndTextFieldElement>, 'type' | 'value' | 'defaultValue' | 'default-value' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'inputMode' | 'inputmode' | 'enterKeyHint' | 'enterkeyhint' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'pattern' | 'min' | 'max' | 'step' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Input type. */
      type?: UndTextFieldElement['type'];
      /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
      value?: UndTextFieldElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndTextFieldElement['defaultValue'];
      /** Size of the field. */
      size?: UndTextFieldElement['size'];
      /** Makes the value read-only (still focusable and submitted). */
      readOnly?: UndTextFieldElement['readOnly'];
      /** Placeholder hint. Never a substitute for a label. */
      placeholder?: UndTextFieldElement['placeholder'];
      /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
      autocomplete?: UndTextFieldElement['autocomplete'];
      /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
      inputMode?: UndTextFieldElement['inputMode'];
      /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
      enterKeyHint?: UndTextFieldElement['enterKeyHint'];
      /** Minimum length (native validation). */
      minLength?: UndTextFieldElement['minLength'];
      /** Maximum length (native, counted in UTF-16 code units). */
      maxLength?: UndTextFieldElement['maxLength'];
      /** Pattern the value must match (native validation). */
      pattern?: UndTextFieldElement['pattern'];
      /** Minimum for `type="number"`. */
      min?: UndTextFieldElement['min'];
      /** Maximum for `type="number"`. */
      max?: UndTextFieldElement['max'];
      /** Step for `type="number"`. */
      step?: UndTextFieldElement['step'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndTextFieldElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndTextFieldElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndTextFieldElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndTextFieldElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndTextFieldElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTextFieldElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTextFieldElement['name'];
      'default-value'?: UndTextFieldElement['defaultValue'];
      readonly?: boolean;
      inputmode?: UndTextFieldElement['inputMode'];
      enterkeyhint?: UndTextFieldElement['enterKeyHint'];
      minlength?: UndTextFieldElement['minLength'];
      maxlength?: UndTextFieldElement['maxLength'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-textarea': Omit<HTMLAttributes<UndTextareaElement>, 'value' | 'defaultValue' | 'default-value' | 'rows' | 'autoResize' | 'auto-resize' | 'resize' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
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
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndTextareaElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndTextareaElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndTextareaElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndTextareaElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndTextareaElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTextareaElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTextareaElement['name'];
      'default-value'?: UndTextareaElement['defaultValue'];
      'auto-resize'?: boolean;
      readonly?: boolean;
      minlength?: UndTextareaElement['minLength'];
      maxlength?: UndTextareaElement['maxLength'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-visually-hidden': Omit<HTMLAttributes<UndVisuallyHiddenElement>, 'focusable'> & {
      /** Show the content while something inside it has focus (skip links). */
      focusable?: UndVisuallyHiddenElement['focusable'];
    };
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-button', 'und-checkbox', 'und-form-field', 'und-radio', 'und-radio-group', 'und-slider', 'und-switch', 'und-text-field', 'und-textarea', 'und-visually-hidden'] as const;
