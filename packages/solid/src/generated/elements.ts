// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
import type { JSX } from '@solidjs/web/jsx-runtime';
import type { UndButton as UndButtonElement, UndCheckbox as UndCheckboxElement, UndFormField as UndFormFieldElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndSlider as UndSliderElement, UndSwitch as UndSwitchElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      'und-button': JSX.HTMLAttributes<UndButtonElement> & {
        /** Visual style. */
        variant?: UndButtonElement['variant'];
        'prop:variant'?: UndButtonElement['variant'];
        /** Color intent. */
        tone?: UndButtonElement['tone'];
        'prop:tone'?: UndButtonElement['tone'];
        /** Size of the button. */
        size?: UndButtonElement['size'];
        'prop:size'?: UndButtonElement['size'];
        /** Behaviour inside a form, as on a native button. */
        type?: UndButtonElement['type'];
        'prop:type'?: UndButtonElement['type'];
        /** Disables the button. It is removed from the tab order, as natively. For a focusable "disabled with explanation" button, use `loading` or wait for the planned `disabled-focusable` option. */
        disabled?: boolean;
        'prop:disabled'?: UndButtonElement['disabled'];
        /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
        loading?: boolean;
        'prop:loading'?: UndButtonElement['loading'];
        /** Text announced through a polite live region when `loading` turns on. */
        'loading-label'?: UndButtonElement['loadingLabel'];
        'prop:loadingLabel'?: UndButtonElement['loadingLabel'];
        /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner button). Prefer visible text when you can. */
        label?: UndButtonElement['label'];
        'prop:label'?: UndButtonElement['label'];
        /** Name submitted with the form data when this button submits the form. */
        name?: UndButtonElement['name'];
        'prop:name'?: UndButtonElement['name'];
        /** Value submitted with `name` when this button submits the form. */
        value?: UndButtonElement['value'];
        'prop:value'?: UndButtonElement['value'];
        /** Stretches the button to the inline size of its container. */
        'full-width'?: boolean;
        'prop:fullWidth'?: UndButtonElement['fullWidth'];
      };
      'und-checkbox': JSX.HTMLAttributes<UndCheckboxElement> & {
        /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
        indeterminate?: boolean;
        'prop:indeterminate'?: UndCheckboxElement['indeterminate'];
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndCheckboxElement['checked'];
        /** Checked state restored on form reset (defaults to the initial `checked`). */
        'default-checked'?: UndCheckboxElement['defaultChecked'];
        'prop:defaultChecked'?: UndCheckboxElement['defaultChecked'];
        /** Value submitted with `name` when checked. */
        value?: UndCheckboxElement['value'];
        'prop:value'?: UndCheckboxElement['value'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndCheckboxElement['label'];
        'prop:label'?: UndCheckboxElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndCheckboxElement['description'];
        'prop:description'?: UndCheckboxElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndCheckboxElement['error'];
        'prop:error'?: UndCheckboxElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndCheckboxElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndCheckboxElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndCheckboxElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndCheckboxElement['name'];
        'prop:name'?: UndCheckboxElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-form-field': JSX.HTMLAttributes<UndFormFieldElement> & {
        /** Visible label text. */
        label?: UndFormFieldElement['label'];
        'prop:label'?: UndFormFieldElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndFormFieldElement['description'];
        'prop:description'?: UndFormFieldElement['description'];
        /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
        error?: UndFormFieldElement['error'];
        'prop:error'?: UndFormFieldElement['error'];
        /** Marks the control required (also sets `required` on a native control). */
        required?: boolean;
        'prop:required'?: UndFormFieldElement['required'];
        /** Shows an "(optional)" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndFormFieldElement['optional'];
      };
      'und-radio': JSX.HTMLAttributes<UndRadioElement> & {
        /** Value submitted, and the group's `value`, when this option is checked. */
        value?: UndRadioElement['value'];
        'prop:value'?: UndRadioElement['value'];
        /** Visible label text (or pass the label as children). */
        label?: UndRadioElement['label'];
        'prop:label'?: UndRadioElement['label'];
        /** Help text under the option label. */
        description?: UndRadioElement['description'];
        'prop:description'?: UndRadioElement['description'];
        /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
        checked?: boolean;
        'prop:checked'?: UndRadioElement['checked'];
        /** Disables this option only. */
        disabled?: boolean;
        'prop:disabled'?: UndRadioElement['disabled'];
      };
      'und-radio-group': JSX.HTMLAttributes<UndRadioGroupElement> & {
        /** Visible group label (referenced by `aria-labelledby`). */
        label?: UndRadioGroupElement['label'];
        'prop:label'?: UndRadioGroupElement['label'];
        /** Help text for the group, referenced by `aria-describedby`. */
        description?: UndRadioGroupElement['description'];
        'prop:description'?: UndRadioGroupElement['description'];
        /** Error message for the group. Setting it marks the group invalid. */
        error?: UndRadioGroupElement['error'];
        'prop:error'?: UndRadioGroupElement['error'];
        /** Value of the checked option (`''` when none is checked). */
        value?: UndRadioGroupElement['value'];
        'prop:value'?: UndRadioGroupElement['value'];
        /** Value checked after a form reset (defaults to the initial value). */
        'default-value'?: UndRadioGroupElement['defaultValue'];
        'prop:defaultValue'?: UndRadioGroupElement['defaultValue'];
        /** Name shared by the options and submitted with the form data. */
        name?: UndRadioGroupElement['name'];
        'prop:name'?: UndRadioGroupElement['name'];
        /** Requires a choice before the form submits. */
        required?: boolean;
        'prop:required'?: UndRadioGroupElement['required'];
        /** Disables every option. */
        disabled?: boolean;
        'prop:disabled'?: UndRadioGroupElement['disabled'];
        /** Layout of the options. Arrow keys work in both directions either way. */
        orientation?: UndRadioGroupElement['orientation'];
        'prop:orientation'?: UndRadioGroupElement['orientation'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-slider': JSX.HTMLAttributes<UndSliderElement> & {
        /** The value (single mode) or the start of the range (range mode). */
        value?: UndSliderElement['value'];
        'prop:value'?: UndSliderElement['value'];
        /** The end of the range (range mode). Defaults to `max`. */
        'value-end'?: UndSliderElement['valueEnd'];
        'prop:valueEnd'?: UndSliderElement['valueEnd'];
        /** Smallest value. */
        min?: UndSliderElement['min'];
        'prop:min'?: UndSliderElement['min'];
        /** Largest value. */
        max?: UndSliderElement['max'];
        'prop:max'?: UndSliderElement['max'];
        /** Granularity of the value (arrow keys move one step). */
        step?: UndSliderElement['step'];
        'prop:step'?: UndSliderElement['step'];
        /** Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`. */
        'large-step'?: UndSliderElement['largeStep'];
        'prop:largeStep'?: UndSliderElement['largeStep'];
        /** Two thumbs: `value` is the start and `value-end` the end of the range. */
        range?: boolean;
        'prop:range'?: UndSliderElement['range'];
        /** Accessible name suffix of the start thumb in range mode. */
        'start-label'?: UndSliderElement['startLabel'];
        'prop:startLabel'?: UndSliderElement['startLabel'];
        /** Accessible name suffix of the end thumb in range mode. */
        'end-label'?: UndSliderElement['endLabel'];
        'prop:endLabel'?: UndSliderElement['endLabel'];
        /** `Intl.NumberFormat` options for `aria-valuetext`, in the element's language, for example `{ style: 'currency', currency: 'INR' }` gives "₹1,50,000" in `en-IN`. */
        formatOptions?: UndSliderElement['formatOptions'];
        'prop:formatOptions'?: UndSliderElement['formatOptions'];
        /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
        valueText?: UndSliderElement['valueText'];
        'prop:valueText'?: UndSliderElement['valueText'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndSliderElement['label'];
        'prop:label'?: UndSliderElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndSliderElement['description'];
        'prop:description'?: UndSliderElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndSliderElement['error'];
        'prop:error'?: UndSliderElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndSliderElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSliderElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSliderElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSliderElement['name'];
        'prop:name'?: UndSliderElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-switch': JSX.HTMLAttributes<UndSwitchElement> & {
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndSwitchElement['checked'];
        /** Checked state restored on form reset (defaults to the initial `checked`). */
        'default-checked'?: UndSwitchElement['defaultChecked'];
        'prop:defaultChecked'?: UndSwitchElement['defaultChecked'];
        /** Value submitted with `name` when checked. */
        value?: UndSwitchElement['value'];
        'prop:value'?: UndSwitchElement['value'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndSwitchElement['label'];
        'prop:label'?: UndSwitchElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndSwitchElement['description'];
        'prop:description'?: UndSwitchElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndSwitchElement['error'];
        'prop:error'?: UndSwitchElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndSwitchElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSwitchElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSwitchElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSwitchElement['name'];
        'prop:name'?: UndSwitchElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-text-field': JSX.HTMLAttributes<UndTextFieldElement> & {
        /** Input type. */
        type?: UndTextFieldElement['type'];
        'prop:type'?: UndTextFieldElement['type'];
        /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
        value?: UndTextFieldElement['value'];
        'prop:value'?: UndTextFieldElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndTextFieldElement['defaultValue'];
        'prop:defaultValue'?: UndTextFieldElement['defaultValue'];
        /** Size of the field. */
        size?: UndTextFieldElement['size'];
        'prop:size'?: UndTextFieldElement['size'];
        /** Makes the value read-only (still focusable and submitted). */
        readonly?: boolean;
        'prop:readOnly'?: UndTextFieldElement['readOnly'];
        /** Placeholder hint. Never a substitute for a label. */
        placeholder?: UndTextFieldElement['placeholder'];
        'prop:placeholder'?: UndTextFieldElement['placeholder'];
        /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
        autocomplete?: UndTextFieldElement['autocomplete'];
        'prop:autocomplete'?: UndTextFieldElement['autocomplete'];
        /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
        inputmode?: UndTextFieldElement['inputMode'];
        'prop:inputMode'?: UndTextFieldElement['inputMode'];
        /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
        enterkeyhint?: UndTextFieldElement['enterKeyHint'];
        'prop:enterKeyHint'?: UndTextFieldElement['enterKeyHint'];
        /** Minimum length (native validation). */
        minlength?: UndTextFieldElement['minLength'];
        'prop:minLength'?: UndTextFieldElement['minLength'];
        /** Maximum length (native, counted in UTF-16 code units). */
        maxlength?: UndTextFieldElement['maxLength'];
        'prop:maxLength'?: UndTextFieldElement['maxLength'];
        /** Pattern the value must match (native validation). */
        pattern?: UndTextFieldElement['pattern'];
        'prop:pattern'?: UndTextFieldElement['pattern'];
        /** Minimum for `type="number"`. */
        min?: UndTextFieldElement['min'];
        'prop:min'?: UndTextFieldElement['min'];
        /** Maximum for `type="number"`. */
        max?: UndTextFieldElement['max'];
        'prop:max'?: UndTextFieldElement['max'];
        /** Step for `type="number"`. */
        step?: UndTextFieldElement['step'];
        'prop:step'?: UndTextFieldElement['step'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndTextFieldElement['label'];
        'prop:label'?: UndTextFieldElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndTextFieldElement['description'];
        'prop:description'?: UndTextFieldElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndTextFieldElement['error'];
        'prop:error'?: UndTextFieldElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndTextFieldElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTextFieldElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTextFieldElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTextFieldElement['name'];
        'prop:name'?: UndTextFieldElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-textarea': JSX.HTMLAttributes<UndTextareaElement> & {
        /** Current value. The initial value is also the default restored by a form reset, as on a native textarea. */
        value?: UndTextareaElement['value'];
        'prop:value'?: UndTextareaElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndTextareaElement['defaultValue'];
        'prop:defaultValue'?: UndTextareaElement['defaultValue'];
        /** Visible rows (the minimum while auto-resizing). */
        rows?: UndTextareaElement['rows'];
        'prop:rows'?: UndTextareaElement['rows'];
        /** Grows the field with its content (up to `--und-textarea-max-height`). */
        'auto-resize'?: boolean;
        'prop:autoResize'?: UndTextareaElement['autoResize'];
        /** Which directions the user can resize the field in. */
        resize?: UndTextareaElement['resize'];
        'prop:resize'?: UndTextareaElement['resize'];
        /** Makes the value read-only (still focusable and submitted). */
        readonly?: boolean;
        'prop:readOnly'?: UndTextareaElement['readOnly'];
        /** Placeholder hint. Never a substitute for a label. */
        placeholder?: UndTextareaElement['placeholder'];
        'prop:placeholder'?: UndTextareaElement['placeholder'];
        /** Autofill hint, passed through (WCAG 1.3.5). */
        autocomplete?: UndTextareaElement['autocomplete'];
        'prop:autocomplete'?: UndTextareaElement['autocomplete'];
        /** Minimum length (native validation). */
        minlength?: UndTextareaElement['minLength'];
        'prop:minLength'?: UndTextareaElement['minLength'];
        /** Maximum length (native, counted in UTF-16 code units). */
        maxlength?: UndTextareaElement['maxLength'];
        'prop:maxLength'?: UndTextareaElement['maxLength'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndTextareaElement['label'];
        'prop:label'?: UndTextareaElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndTextareaElement['description'];
        'prop:description'?: UndTextareaElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndTextareaElement['error'];
        'prop:error'?: UndTextareaElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndTextareaElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTextareaElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTextareaElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTextareaElement['name'];
        'prop:name'?: UndTextareaElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-visually-hidden': JSX.HTMLAttributes<UndVisuallyHiddenElement> & {
        /** Show the content while something inside it has focus (skip links). */
        focusable?: boolean;
        'prop:focusable'?: UndVisuallyHiddenElement['focusable'];
      };
    }
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-button', 'und-checkbox', 'und-form-field', 'und-radio', 'und-radio-group', 'und-slider', 'und-switch', 'und-text-field', 'und-textarea', 'und-visually-hidden'] as const;
